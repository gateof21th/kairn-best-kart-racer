// Pasar Malam GP — make.fun entrypoint (program/v1, node22).
// Running `node main.ts` writes the playable game to out/index.html
// and copies the screenshots next to it. No dependencies, no network.
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "out");
mkdirSync(join(out, "screenshots"), { recursive: true });

copyFileSync(join(root, "game.html"), join(out, "index.html"));
console.log("wrote out/index.html (Pasar Malam GP)");

const shots = join(root, "screenshots");
if (existsSync(shots)) {
  for (const name of readdirSync(shots).sort()) {
    if (name.endsWith(".png")) {
      copyFileSync(join(shots, name), join(out, "screenshots", name));
      console.log("wrote out/screenshots/" + name);
    }
  }
}

console.log("");
console.log("Play: open out/index.html in a desktop browser, press ENTER.");
console.log("Drive with WASD / arrow keys, hold SPACE through corners to");
console.log("drift, release for a boost. R resets to the track, P pauses.");
console.log("Three laps against five rival karts around the night market.");
