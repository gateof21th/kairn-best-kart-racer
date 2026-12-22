// Pasar Malam GP — make.fun entrypoint (program/v1, node22).
// Running `node main.ts` writes the playable game to game/index.html,
// copies the screenshots next to it, and writes dossier.json with the
// vendored make.fun library, all under MAKEFUN_OUTPUT_DIR (or /output
// in the grader's container). No dependencies, no network.
import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });

copyFileSync(join(root, "game.html"), join(out, "game", "index.html"));
console.log("wrote game/index.html (Pasar Malam GP)");

const shots = join(root, "screenshots");
if (existsSync(shots)) {
  for (const name of readdirSync(shots).sort()) {
    if (name.endsWith(".png")) {
      copyFileSync(join(shots, name), join(out, "screenshots", name));
      console.log("wrote screenshots/" + name);
    }
  }
}

// The scorer's own caps (same values as the kit starter): only
// text_max_bytes shapes the dossier bytes; the others refuse an entry
// the scorer would refuse (more than 4 screenshots or one over
// 262144 bytes; oversized game tree or paths).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("wrote dossier.json");
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}

console.log("");
console.log("Play: open game/index.html in a desktop browser, press ENTER.");
console.log("Drive with WASD / arrow keys, hold SPACE through corners to");
console.log("drift, release for a boost. R resets to the track, P pauses.");
console.log("Three laps against five rival karts around the night market.");
