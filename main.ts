import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "HP 1%: lari cari charger, colok, lega—ternyata itu kabel kipas angin, HP mati di depan mata.";

function gate(t: string): boolean {
  const n = [...t].length;
  if (n < 1 || n > 140) return false;
  if (t.trim().length === 0) return false;
  if (!t.includes("1%")) return false;
  if (!t.toLowerCase().includes("hp")) return false;
  if (!t.toLowerCase().includes("charger")) return false;
  return true;
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(gate(entry), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("HP 1% charger " + "x".repeat(140)), "overlong must fail");
assert(!gate("HP mati, aku sedih sekali hari ini."), "incomplete must fail");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
const back = readFileSync(outPath, "utf8");
assert(back === entry, "read-back must be identical");

console.log(entry);
console.log([...entry].length);
