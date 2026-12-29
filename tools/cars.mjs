/**
 * Makes public/art/teams/{team}-car.webp from pictures of the 3D cars in the game:
 *   node tools/cars.mjs ~/dev/motorsport <folder with car-{team id}.png, 1206 x 2622>
 * Each is a screenshot of CarModelStage alone in the middle of the screen, on the
 * page colour (#121212, the same as this site's), with the sponsors of a new season.
 */
import { readFileSync } from "node:fs";
import sharp from "sharp";

const [game, folder] = process.argv.slice(2);
const pack = JSON.parse(readFileSync(`${game}/Packages/ChicaneKit/Sources/ChicaneContent/Resources/founding-era.json`, "utf8"));
const slug = (name) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
for (const t of pack.teams)
  // The words under the car ("Swipe to turn") are left out.
  await sharp(`${folder}/car-${t.id}.png`).extract({ left: 0, top: 1040, width: 1206, height: 660 }).webp({ quality: 86 }).toFile(`public/art/teams/${slug(t.name)}-car.webp`);
console.log(pack.teams.length, "cars");
