/**
 * Makes lib/teams.json and the pictures in public/art/teams from the game:
 *   node tools/teams.mjs ~/dev/motorsport
 * Every number, name and newspaper story is the game's own. Our words about
 * the teams are in lib/team-words.ts: read them again after running this.
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const game = process.argv[2];
if (!game) throw new Error("Where is the game's repository?");
const content = `${game}/Packages/ChicaneKit/Sources/ChicaneContent/Resources`;
const assets = `${game}/Chicane/Assets.xcassets`;
const read = (name) => JSON.parse(readFileSync(`${content}/${name}.json`, "utf8"));
const pack = read("founding-era");
const file = read("home-papers");
const papers = Array.isArray(file) ? file : file.papers;
const circuits = JSON.parse(readFileSync("lib/circuits.json", "utf8"));

// Two stories from each paper, a good Monday and a bad one, by headline, and what fills the gaps.
// The outcome decides the mark as in the game (HomePapers.swift): 1 is the best and 6 the worst.
const marks = { win: 1, podium: 1, good: 2, poor: 5, doubleOut: 6 };
const stories = {
  valory: [
    { headline: "{driver} rules the fast lane!", driver: "Ferreira", circuit: "Autodromo Fiorenza" },
    { headline: "Stuck in low gear today", driver: "Reid", place: "9th", circuit: "Drakemoor" },
  ],
  kestrel: [
    { headline: "Orderly win for {team} at {circuit}", driver: "Varga", circuit: "Kirkwall Park" },
    { headline: "Neither car finishes for {team}", circuit: "Drakemoor" },
  ],
  aurelia: [
    { headline: "Joy at {circuit} as {driver} wins", driver: "Bassani", circuit: "Saint-Oriel" },
    { headline: "{driver} left with a sore {place}", driver: "Costa", place: "11th", circuit: "Hollowmere Park" },
  ],
  nordwind: [
    { headline: "{driver} takes the win at {circuit}", driver: "Halvorsen", circuit: "Kirkwall Park" },
    { headline: "Neither car reaches the flag", circuit: "Arunta Flats" },
  ],
  meridian: [
    { headline: "Strong Finish for {team} at {circuit}", driver: "Harland", place: "4th", circuit: "Arunta Flats" },
    { headline: "{driver} Falls Short in {place}", driver: "Lindqvist", place: "14th", circuit: "Vinterhavn Ring" },
  ],
  "brennan-ms": [
    { headline: "Top spot for {team}", driver: "Brennan", circuit: "Hollowmere Park" },
    { headline: "Double exit at {circuit}", circuit: "Autodromo Fiorenza" },
  ],
  solera: [
    { headline: "Straight to first place", driver: "Requena", circuit: "Terra Alta" },
    { headline: "{driver} stuck in {place}", driver: "Delgado", place: "15th", circuit: "Drakemoor" },
  ],
  ravenscroft: [
    { headline: "A polished victory for {driver}", driver: "Marchand", circuit: "Circuito de Valmara" },
    { headline: "Two cars out for {team} at {circuit}", circuit: "Tsurugi Speedway" },
  ],
  tessera: [
    { headline: "{driver} impresses in {place}", driver: "Tamura", place: "6th", circuit: "Hollowmere Park" },
    { headline: "{driver} finishes a dull {place}", driver: "Osei", place: "17th", circuit: "Drakemoor" },
  ],
  ashgrove: [
    { headline: "No complaints from {circuit}", driver: "Fenwick", circuit: "Saint-Oriel" },
    { headline: "Well below par at {circuit}", driver: "Venn", place: "20th", circuit: "Kirkwall Park" },
  ],
  vantablack: [
    { headline: "Top of the world for {driver} and {team}", driver: "Duarte", circuit: "Terra Alta" },
    { headline: "Double exit stops the music at {circuit}", circuit: "Saint-Oriel" },
  ],
};

const slug = (name) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
const level = (value) => Math.min(5, Math.max(1, Math.round(value)));
const asks = ["two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

mkdirSync("public/art/teams", { recursive: true });
mkdirSync("public/art/drivers", { recursive: true });
/** The workshop, full size for its own page and small for the list. */
async function photo(from, to) {
  const hq = sharp(`${assets}/Places/hq-${from}.imageset/hq-${from}.jpg`);
  await hq.clone().webp({ quality: 82 }).toFile(`public/art/teams/${to}.webp`);
  await hq.clone().resize(760).webp({ quality: 78 }).toFile(`public/art/teams/${to}-small.webp`);
}
const people = new Map(pack.drivers.map((d) => [d.id, d]));
const teams = [];
for (const t of pack.teams) {
  const id = slug(t.name);
  const paper = papers.find((p) => p.nation === t.homeNation);
  const editions = stories[t.id].map((story) => {
    const piece = paper.pieces.find((p) => p.headline === story.headline);
    if (!piece) throw new Error(`${paper.name} no longer prints "${story.headline}"`);
    const mark = marks[piece.outcome];
    if (!mark) throw new Error(`${paper.name}: no mark for "${piece.outcome}"`);
    // A race at home has stories of its own.
    const track = circuits.find((c) => c.name === story.circuit);
    if (!track || track.country === t.homeNation) throw new Error(`${paper.name}: "${story.headline}" at ${story.circuit}`);
    const filled = (text) => {
      const done = text.replace(/\{(\w+)\}/g, (gap, key) => (key === "team" ? t.name : key === "boss" ? "the boss" : (story[key] ?? gap)));
      if (done.includes("{")) throw new Error(`${paper.name}: nothing for a gap in "${text}"`);
      return done.replace(/(^|[.!?] )(\p{Ll})/gu, (_, before, l) => before + l.toUpperCase());
    };
    return { mark, headline: filled(piece.headline), body: filled(piece.body), extra: filled(piece.extra) };
  });
  const strength = (t.aero + t.powertrain + t.reliability + t.tyreManagement) / 4;
  // The place of this car among the eleven, for each of the four things a car is made of.
  const rank = (axis) => 1 + pack.teams.filter((other) => other[axis] > t[axis]).length;
  teams.push({
    id, name: t.name, country: t.homeNation, colour: `#${t.liveryHex}`, founded: t.foundedYear,
    // The bars and the job on the game's own card (PickTeamStep, TeamJob, JobGoal).
    speed: level((strength - 35) / 5), money: level((t.startingBudget / 1e6 - 32) / 12), budget: t.startingBudget / 1e6,
    asked: t.contractPlace === 1 ? "Win the title" : t.contractPlace >= 11 ? "Don’t finish last" : `Finish in the top ${asks[t.contractPlace - 2]}`,
    job: t.contractPlace <= 2 ? "Fight for the title" : t.contractPlace <= 5 ? "Fight for podiums" : t.contractPlace <= 8 ? "Fight for points" : "Underdog",
    titles: { drivers: t.honours.driversTitles, teams: t.honours.constructorsTitles },
    car: { corners: rank("aero"), straights: rank("powertrain"), lasting: rank("reliability"), tyres: rank("tyreManagement") },
    drivers: t.driverIDs.map((d) => ({ id: d, name: people.get(d).name, age: people.get(d).age, from: people.get(d).hometown })),
    home: circuits.filter((c) => c.country === t.homeNation).map((c) => c.id),
    paper: { name: paper.name, habit: paper.habit, good: editions[0], bad: editions[1] },
  });
  await photo(t.id, id);
  copyFileSync(`${assets}/Badges/badge-${t.id}.imageset/badge-${t.id}.svg`, `public/art/teams/${id}-badge.svg`);
  // What a shared link shows. A JPEG: not every app that previews links reads WebP.
  const badge = await sharp(`public/art/teams/${id}-badge.svg`, { density: 300 }).resize(250, 250, { fit: "contain", background: "#0000" }).png().toBuffer();
  await sharp(`${assets}/Places/hq-${t.id}.imageset/hq-${t.id}.jpg`).resize(1200, 630).composite([{ input: badge, left: 60, top: 320 }]).jpeg({ quality: 82 }).toFile(`public/art/teams/${id}-share.jpg`);
  for (const d of t.driverIDs) await sharp(`${assets}/Portraits/portrait-${d}.imageset/portrait-${d}.jpg`).resize(480).webp({ quality: 80 }).toFile(`public/art/drivers/${d}.webp`);
}
await photo("player", "your-own");
writeFileSync("lib/teams.json", `[\n${teams.map((t) => JSON.stringify(t)).join(",\n")}\n]\n`);
console.log(teams.length, "teams");
