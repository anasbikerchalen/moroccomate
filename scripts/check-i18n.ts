import fs from 'node:fs';
import path from 'node:path';

const LOCALES_DIR = path.resolve(process.cwd(), 'src/locales');
const BASE_LANG = 'en';
const TARGET_LANGS = ['fr', 'es', 'de', 'ar'] as const;

type FlatMap = Record<string, string>;

function flattenLocale(obj: unknown, prefix = '', out: FlatMap = {}): FlatMap {
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      const itemKey = `${prefix}[${idx}]`;
      if (typeof item === 'string') {
        out[itemKey] = item;
      } else if (item && typeof item === 'object') {
        flattenLocale(item, itemKey, out);
      } else {
        throw new Error(`Non-string array item at "${itemKey}" (got ${typeof item})`);
      }
    });
    return out;
  }
  if (!obj || typeof obj !== 'object') {
    return out;
  }
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (Array.isArray(value)) {
      flattenLocale(value, fullKey, out);
    } else if (value && typeof value === 'object') {
      flattenLocale(value, fullKey, out);
    } else if (typeof value === 'string') {
      out[fullKey] = value;
    } else {
      throw new Error(`Non-string leaf value at "${fullKey}" (got ${typeof value})`);
    }
  }
  return out;
}

function extractPlaceholders(str: string): string[] {
  const matches = str.match(/\{\{\s*[^}]+\s*\}\}/g) || [];
  return Array.from(new Set(matches.map((m) => m.replace(/\s+/g, '')))).sort();
}

function loadFlat(lang: string): FlatMap {
  const filePath = path.join(LOCALES_DIR, `${lang}.json`);
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  return flattenLocale(raw);
}

const base = loadFlat(BASE_LANG);
const baseKeys = Object.keys(base).sort();
let hasFailure = false;

const emptyBase = baseKeys.filter((k) => base[k].trim().length === 0);
if (emptyBase.length > 0) {
  console.error(`[i18n] ${BASE_LANG}: ${emptyBase.length} empty string value(s):`, emptyBase);
  hasFailure = true;
}

for (const lang of TARGET_LANGS) {
  const target = loadFlat(lang);
  const targetKeys = Object.keys(target).sort();
  const targetSet = new Set(targetKeys);
  const baseSet = new Set(baseKeys);

  const missing = baseKeys.filter((k) => !targetSet.has(k));
  const extra = targetKeys.filter((k) => !baseSet.has(k));
  const empty = targetKeys.filter((k) => target[k].trim().length === 0);
  const placeholderMismatches: string[] = [];

  for (const key of baseKeys) {
    if (!targetSet.has(key)) continue;
    const expected = extractPlaceholders(base[key]);
    const actual = extractPlaceholders(target[key]);
    if (expected.join(',') !== actual.join(',')) {
      placeholderMismatches.push(
        `${key} (expected [${expected.join(', ')}], got [${actual.join(', ')}])`
      );
    }
  }

  if (missing.length || extra.length || empty.length || placeholderMismatches.length) {
    hasFailure = true;
    console.error(`[i18n] ${lang}: FAILED`);
    if (missing.length) console.error(`  - Missing (${missing.length}):`, missing);
    if (extra.length) console.error(`  - Extra/orphan (${extra.length}):`, extra);
    if (empty.length) console.error(`  - Empty (${empty.length}):`, empty);
    if (placeholderMismatches.length) {
      console.error(`  - Placeholder mismatches (${placeholderMismatches.length}):`, placeholderMismatches);
    }
  } else {
    console.log(`[i18n] ${lang}: OK (${targetKeys.length}/${baseKeys.length} keys aligned)`);
  }
}

if (hasFailure) {
  process.exit(1);
}
console.log(`[i18n] All 5 locales strictly aligned (${baseKeys.length} keys each).`);
