// BotArena entrypoint (Node 22): writes game/, screenshots/ and dossier.json to /output
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}
const dossier = {
  name: "BotArena",
  discipline: "sealed-bid delivery orders",
  rules: { orders: 30, size: "1-5", ceiling: "8-28", capacity: 24, costPerUnit: 3, legs: "same sequence, seats swapped" },
  bots: ["Sprint", "Marge", "Taktik", "Zufall-fix", "Taktik v2"],
  screens: ["Arena", "Replay", "Leaderboard", "Compare", "Developer"],
  determinism: "same seed + same bots = identical duel log and hash",
  open: "game/index.html (static, no network, no build step)",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
console.log("BotArena written to", out);
