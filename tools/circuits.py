#!/usr/bin/env python3
"""Writes lib/circuits.json from the game's own files, so the site never
disagrees with the app.

    python3 tools/circuits.py ~/dev/motorsport

The sums are the app's: speeds as `Track.topSpeedKph`, sectors as
`LapProgressMap`, corners as `CircuitGeometry.corners`, a stop as
`PitStopModel.expectedStopTime` for an average crew.
"""
import json, math, re, sys
from pathlib import Path

game = Path(sys.argv[1]).expanduser()
out = Path(__file__).resolve().parent.parent / "lib" / "circuits.json"
pack = json.loads((game / "Packages/ChicaneKit/Sources/ChicaneContent/Resources/founding-era.json").read_text())
hills_file = (game / "Chicane/Design/CircuitModel/CircuitHills.swift").read_text()
hills = {k: [float(x) for x in v.split(",")] for k, v in re.findall(r'"([a-z-]+)": \[([\d., ]+)\]', hills_file)}
tuning = (game / "Packages/ChicaneKit/Sources/RaceSim/Tuning.swift").read_text()
number = lambda name: float(re.search(rf"public var {name}: Double = ([\d.]+)", tuning)[1])
STANDING = number("pitStationaryBase") + 0.5 * 0.9 - number("pitLaneSecondsAtTheBox")
roads = {"United Kingdom": "uk", "United States": "usa", "United Arab Emirates": "uae"}
road = lambda country: roads.get(country, country.lower().replace(" ", ""))


def smooth(points):
    """`TrackLayout.position`: neighbours averaged, then a cubic B-spline."""
    n, weights = len(points), [70, 56, 28, 8, 1]
    soft = []
    for i in range(n):
        xy = [points[i][a] * weights[0] for a in (0, 1)]
        for r in range(1, 5):
            for a in (0, 1):
                xy[a] += (points[i - r][a] + points[(i + r) % n][a]) * weights[r]
        soft.append([v / 256 for v in xy])

    def at(progress):
        s = progress % 1 * n
        i, t = int(s) % n, s % 1
        u = 1 - t
        w = (u**3 / 6, (3 * t**3 - 6 * t * t + 4) / 6, (3 * u**3 - 6 * u * u + 4) / 6, t**3 / 6)
        return [sum(w[k] * soft[(i + k - 1) % n][a] for k in range(4)) for a in (0, 1)]

    return at


def corners(at, count=240, k=5):
    ring = [at(i / count) for i in range(count)]
    p = lambda i: ring[i % count]
    bend = []
    for i in range(count):
        a, b, c = p(i - k), p(i), p(i + k)
        v, w = (b[0] - a[0], b[1] - a[1]), (c[0] - b[0], c[1] - b[1])
        bend.append(abs(math.atan2(v[0] * w[1] - v[1] * w[0], v[0] * w[0] + v[1] * w[1])))
    peaks = [i for i in range(count) if bend[i] >= math.radians(28) and bend[i] >= bend[i - 1] and bend[i] > bend[(i + 1) % count]]
    kept = []
    for i in sorted(peaks, key=lambda i: -bend[i]):
        if len(kept) < 10 and all(min(abs(j - i), count - abs(j - i)) >= count // 25 for j in kept):
            kept.append(i)

    def unit(x, y):
        length = max(math.hypot(x, y), 1e-9)
        return x / length, y / length

    found = []
    for i in sorted(kept):
        b, a, c = p(i), p(i - k), p(i + k)
        back, ahead = unit(a[0] - b[0], a[1] - b[1]), unit(c[0] - b[0], c[1] - b[1])
        inward = unit(back[0] + ahead[0], back[1] + ahead[1])
        found.append((i / count, b, (-inward[0], -inward[1])))
    return found


def sector_ends(shares, speeds):
    clock = [0.0]
    for v in speeds:
        clock.append(clock[-1] + 1 / v)
    ends, running = [], 0.0
    for share in shares[:-1]:
        running += share
        due = running * clock[-1]
        i = next(j for j in range(len(speeds)) if clock[j + 1] >= due)
        ends.append(round((i + (due - clock[i]) / (clock[i + 1] - clock[i])) / len(speeds), 4))
    return ends


def height(metres, progress):
    """`CircuitHills.metres(at:)`"""
    n = len(metres)
    step, t = int(progress % 1 * n), progress % 1 * n % 1
    a, b, c, d = (metres[(step + o) % n] for o in (-1, 0, 1, 2))
    return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))


written = []
for order, name in enumerate(pack["calendar"], 1):
    t = next(t for t in pack["tracks"] if t["id"] == name)
    flat, speeds = t["layout"], t["speedProfile"]
    points = [flat[i : i + 2] for i in range(0, len(flat), 2)]
    top = t["lapDistanceKm"] * 1000 / (t["baseLapTimeSeconds"] / (sum(1 / v for v in speeds) / len(speeds))) * 3.6
    at = smooth(points)
    turns = []
    for progress, apex, outward in corners(at):
        i = round(progress * len(speeds))
        slow = min(speeds[(i + o) % len(speeds)] for o in range(-3, 4))
        turns.append({"at": round(progress, 4), "apex": [round(v, 4) for v in apex], "out": [round(v, 3) for v in outward], "kph": round(top * slow)})
    metres = [height(hills[name], i / 72) for i in range(72)]
    low = min(metres)
    written.append({
        "id": name, "round": order, "name": t["name"], "country": t["country"], "road": road(t["country"]),
        "laps": t["laps"], "km": t["lapDistanceKm"], "lapSeconds": t["baseLapTimeSeconds"],
        "rain": t["rainProbability"], "passing": t["overtakingDifficulty"], "wear": t["tyreAbrasiveness"],
        "bumps": t["surfaceRoughness"], "slipstreams": t["slipstreamZones"], "corneringMatters": t["aeroSensitivity"],
        "stop": round(t["pitLaneLossSeconds"] + STANDING), "altitude": t["altitudeMetres"],
        "top": round(top), "slowest": round(top * min(speeds)), "climb": round(max(metres) - low),
        "sectors": sector_ends(t["sectorShares"], speeds), "corners": turns,
        "speeds": [round(top * v) for v in speeds], "heights": [round(m - low, 1) for m in metres],
        "points": [[round(v, 3) for v in p] for p in points],
    })

out.write_text("[\n" + ",\n".join(json.dumps(c, separators=(",", ":")) for c in written) + "\n]\n")
