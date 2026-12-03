/**
 * Keeps Marathi in step with English. Runs automatically before every build.
 * Fails if: a translation is empty, Marathi has no Devanagari text, or one language
 * was edited while the other was left as it was.
 * It does not translate for you.
 *
 *   npm run check:i18n     check
 *   npm run i18n:approve   record the current text after reviewing both languages
 *                          (also needed when only one side really should change, e.g. a typo fix)
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = "src/content";
const lockFile = "translations.lock.json";
const update = process.argv.includes("--update");
const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 12);
const lock = existsSync(lockFile) ? JSON.parse(readFileSync(lockFile, "utf8")) : {};
const next = {};
const broken = [];
const stale = [];

function walk(node, path) {
  if (!node || typeof node !== "object") return;
  if ("en" in node || "mr" in node) {
    const { en, mr } = node;
    if (!en?.trim() || !mr?.trim()) return broken.push(`${path}: missing ${en?.trim() ? "Marathi" : "English"}`);
    if (!/[ऀ-ॿ]/.test(mr) && mr !== "PGCE") broken.push(`${path}: Marathi text has no Devanagari characters`);
    const now = [hash(en), hash(mr)];
    const old = lock[path];
    next[path] = now;
    if (old && (old[0] !== now[0]) !== (old[1] !== now[1])) {
      stale.push(`${path}: ${old[0] !== now[0] ? "English changed, update Marathi" : "Marathi changed, check English"}`);
    }
    return;
  }
  for (const [k, v] of Object.entries(node)) walk(v, `${path}.${v?.slug ?? v?.id ?? k}`);
}

for (const f of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
  walk(JSON.parse(readFileSync(join(dir, f), "utf8")), f.replace(".json", ""));
}

const problems = update ? broken : [...broken, ...stale];
if (problems.length) {
  console.error(`Translation check failed (${problems.length}):\n  ` + problems.join("\n  "));
  process.exit(1);
}
// Record new entries and fully re-translated ones; --update records everything.
if (update || JSON.stringify(next) !== JSON.stringify(lock)) writeFileSync(lockFile, JSON.stringify(next, null, 1) + "\n");
console.log(`Translations OK: ${Object.keys(next).length} English/Marathi pairs.`);
