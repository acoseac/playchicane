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

// One story from each paper, by its headline, and what fills the gaps in it.
// `mark` is the game's: 1 is the best and 6 the worst.
const stories = {
  valory: { headline: "Stuck in low gear today", mark: 5, driver: "Reid", place: "9th", circuit: "Hollowmere Park" },
  kestrel: { headline: "Neither car finishes for {team}", mark: 6, circuit: "Drakemoor" },
  aurelia: { headline: "Joy at {circuit} as {driver} wins", mark: 1, driver: "Bassani", circuit: "Autodromo Fiorenza" },
  nordwind: { headline: "{driver} takes the win at {circuit}", mark: 1, driver: "Halvorsen", circuit: "Vinterhavn Ring" },
  meridian: { headline: "Strong Finish for {team} at {circuit}", mark: 2, driver: "Harland", place: "2nd", circuit: "New Avalon Street Circuit" },
  "brennan-ms": { headline: "Top spot for {team}", mark: 1, driver: "Brennan", circuit: "Kirkwall Park" },
  solera: { headline: "{driver} stuck in {place}", mark: 5, driver: "Delgado", place: "15th", circuit: "Circuito de Valmara" },
  ravenscroft: { headline: "A polished victory for {driver}", mark: 1, driver: "Marchand", circuit: "Saint-Oriel" },
  tessera: { headline: "{driver} impresses in {place}", mark: 2, driver: "Tamura", place: "6th", circuit: "Tsurugi Speedway" },
  ashgrove: { headline: "Well below par at {circuit}", mark: 5, driver: "Venn", place: "20th", circuit: "Arunta Flats" },
  vantablack: { headline: "Top of the world for {driver} and {team}", mark: 1, driver: "Duarte", circuit: "Terra Alta" },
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
  const story = stories[t.id];
  const piece = paper.pieces.find((p) => p.headline === story.headline);
  if (!piece) throw new Error(`${paper.name} no longer prints "${story.headline}"`);
  const filled = (text) => {
    const done = text.replace(/\{(\w+)\}/g, (gap, key) => (key === "team" ? t.name : key === "boss" ? "the boss" : (story[key] ?? gap)));
    if (done.includes("{")) throw new Error(`${paper.name}: nothing for a gap in "${text}"`);
    return done.replace(/(^|[.!?] )(\p{Ll})/gu, (_, before, l) => before + l.toUpperCase());
  };
  const strength = (t.aero + t.powertrain + t.reliability + t.tyreManagement) / 4;
  teams.push({
    id, name: t.name, country: t.homeNation, colour: `#${t.liveryHex}`, founded: t.foundedYear,
    // The bars and the job on the game's own card (PickTeamStep, TeamJob, JobGoal).
    speed: level((strength - 35) / 5), money: level((t.startingBudget / 1e6 - 32) / 12), budget: t.startingBudget / 1e6,
    asked: t.contractPlace === 1 ? "Win the title" : t.contractPlace >= 11 ? "Don’t finish last" : `Finish in the top ${asks[t.contractPlace - 2]}`,
    job: t.contractPlace <= 2 ? "Fight for the title" : t.contractPlace <= 5 ? "Fight for podiums" : t.contractPlace <= 8 ? "Fight for points" : "Underdog",
    titles: { drivers: t.honours.driversTitles, teams: t.honours.constructorsTitles },
    drivers: t.driverIDs.map((d) => ({ id: d, name: people.get(d).name, age: people.get(d).age, from: people.get(d).hometown })),
    home: circuits.filter((c) => c.country === t.homeNation).map((c) => c.id),
    paper: { name: paper.name, habit: paper.habit, mark: story.mark, headline: filled(piece.headline), body: filled(piece.body), extra: filled(piece.extra) },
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
