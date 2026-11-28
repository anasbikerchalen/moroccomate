/**
 * =========================================================================
 * ADD STAY-FIT STRUCTURED FIELDS TO ALL SLEEP LISTINGS (IDEMPOTENT)
 * =========================================================================
 *
 * Adds the 7 Stay-Fit structured fields to every listing object across all
 * 25 `src/listings/sleep/*.sleep.ts` city files:
 *   - hasHeatedPool: boolean | null
 *   - hasAirportTransfer: boolean | null
 *   - acceptsCmiCard: boolean | null
 *   - has24hReception: boolean | null
 *   - hasWorkspace: boolean | null
 *   - dietaryOptions: ('halal' | 'vegetarian' | 'vegan' | 'gluten-free')[]
 *   - coupleIdPolicy: 'marriage-cert-for-moroccans' | 'all-welcome-id-required' | 'check-directly'
 *
 * STRICT DATA INTEGRITY:
 *   - Promotes ONLY genuinely verified facts already present in each
 *     listing's real attributes (amenities, vibeTags, tags, logistics, menu,
 *     roomFeatures, faqs, reviewHighlights, cons, description).
 *   - Unconfirmed items are written honestly as `null` / `'check-directly'` /
 *     `[]` so the Stay-Fit UI never fabricates unverified claims while giving
 *     every property ready-to-fill structured slots.
 *
 * Run: npx tsx scripts/add-sleep-fit-fields.ts
 */

import fs from 'fs';
import path from 'path';
import { SLEEP_MASTER } from '../src/data/controllers/sleepController';

const ROOT_DIR = process.cwd();
const SLEEP_DIR = path.join(ROOT_DIR, 'src', 'listings', 'sleep');

type DietaryOption = 'halal' | 'vegetarian' | 'vegan' | 'gluten-free';
type CoupleIdPolicy = 'marriage-cert-for-moroccans' | 'all-welcome-id-required' | 'check-directly';

interface StayFitFieldValues {
  hasHeatedPool: boolean | null;
  hasAirportTransfer: boolean | null;
  acceptsCmiCard: boolean | null;
  has24hReception: boolean | null;
  hasWorkspace: boolean | null;
  dietaryOptions: DietaryOption[];
  coupleIdPolicy: CoupleIdPolicy;
}

const TARGET_KEYS: Array<keyof StayFitFieldValues> = [
  'hasHeatedPool',
  'hasAirportTransfer',
  'acceptsCmiCard',
  'has24hReception',
  'hasWorkspace',
  'dietaryOptions',
  'coupleIdPolicy',
];

function collectText(listing: any): string {
  const faqText = Array.isArray(listing?.faqs)
    ? listing.faqs.map((f: any) => `${f?.question || ''} ${f?.answer || ''}`).join(' ')
    : '';
  return [
    listing?.description,
    listing?.locationSummary,
    listing?.neighborhoodOverview,
    listing?.customStory,
    listing?.tip,
    listing?.childPolicy,
    listing?.cancellationPolicy,
    listing?.logistics?.parking,
    listing?.logistics?.airportTransfer,
    listing?.logistics?.checkIn,
    faqText,
    ...(Array.isArray(listing?.amenities) ? listing.amenities : []),
    ...(Array.isArray(listing?.vibeTags) ? listing.vibeTags : []),
    ...(Array.isArray(listing?.tags) ? listing.tags : []),
    ...(Array.isArray(listing?.roomFeatures) ? listing.roomFeatures : []),
    ...(Array.isArray(listing?.pros) ? listing.pros : []),
    ...(Array.isArray(listing?.cons) ? listing.cons : []),
    listing?.reviewHighlights?.solo,
    listing?.reviewHighlights?.couples,
    listing?.reviewHighlights?.families,
    listing?.reviewHighlights?.business,
    listing?.reviewHighlights?.nomad,
  ]
    .filter(Boolean)
    .join(' ');
}

function inferVerifiedFields(listing: any): StayFitFieldValues {
  const text = collectText(listing);

  // 1. Heated / indoor pool: false strictly when no pool at all; true strictly when heated/indoor explicitly confirmed
  let hasHeatedPool: boolean | null = null;
  if (listing?.hasPool === false) {
    hasHeatedPool = false;
  } else if (
    /\b(heated[- ]?pool|indoor[- ]?pool|heated\s+swimming|pool\s+(?:is\s+)?heated|piscine\s+chauff[ée]e)\b/i.test(
      text
    )
  ) {
    hasHeatedPool = true;
  }

  // 2. Airport transfer: check explicit logistics string first, then amenities/tags/FAQs
  let hasAirportTransfer: boolean | null = null;
  const logisticTransfer = String(listing?.logistics?.airportTransfer || '').trim();
  if (logisticTransfer) {
    hasAirportTransfer = !/^(no|none|not available|unavailable)/i.test(logisticTransfer);
  } else if (/\b(no|without)\s+airport[- ]?(shuttle|transfer)/i.test(text)) {
    hasAirportTransfer = false;
  } else if (/\bairport[- ]?(shuttle|transfer|pickup|pick-up)\b/i.test(text)) {
    hasAirportTransfer = true;
  }

  // 3. Moroccan CMI bank card support
  const paymentMethods = Array.isArray(listing?.paymentMethods) ? listing.paymentMethods : [];
  const hasCmi =
    paymentMethods.some((m: unknown) => /cmi/i.test(String(m))) || /\bcmi\b/i.test(text);
  const acceptsCmiCard: boolean | null = hasCmi ? true : null;

  // 4. 24h reception / late-night check-in
  const checkIn = String(listing?.logistics?.checkIn || '');
  const has24 =
    /24|23:59|00:00|anytime/i.test(checkIn) ||
    /24[- ]?h(?:our)?\s*(?:reception|front\s*desk|check[- ]?in)/i.test(text);
  const has24hReception: boolean | null = has24 ? true : null;

  // 5. Dedicated workspace / co-working
  const roomFeatures = Array.isArray(listing?.roomFeatures) ? listing.roomFeatures : [];
  const amenities = Array.isArray(listing?.amenities) ? listing.amenities : [];
  const hasDesk =
    roomFeatures.some((f: unknown) => /workspace/i.test(String(f))) ||
    amenities.some((a: unknown) => /workspace|co-?working/i.test(String(a))) ||
    /\b(co-?working|dedicated\s*workspace|work\s*desk|laptop[- ]friendly\s*desk)\b/i.test(text);
  const hasWorkspace: boolean | null = hasDesk ? true : null;

  // 6. Verified dietary accommodations
  const menuText = JSON.stringify(listing?.menu || '');
  const dietSource = `${text} ${menuText}`.toLowerCase();
  const dietaryOptions: DietaryOption[] = [];
  if (/\bhalal\b/i.test(dietSource)) dietaryOptions.push('halal');
  if (/\bvegetarian\b/i.test(dietSource)) dietaryOptions.push('vegetarian');
  if (/\bvegan\b/i.test(dietSource)) dietaryOptions.push('vegan');
  if (/\bgluten[- ]?free\b/i.test(dietSource)) dietaryOptions.push('gluten-free');

  // 7. Moroccan couple ID policy
  const faqText = Array.isArray(listing?.faqs)
    ? listing.faqs.map((f: any) => `${f?.question || ''} ${f?.answer || ''}`).join(' ')
    : '';
  const policyText = [
    listing?.reviewHighlights?.couples,
    listing?.childPolicy,
    listing?.tip,
    listing?.description,
    ...(Array.isArray(listing?.cons) ? listing.cons : []),
    faqText,
  ]
    .filter(Boolean)
    .join(' ');

  let coupleIdPolicy: CoupleIdPolicy = 'check-directly';
  if (
    /marriage\s*certificate|acte\s*de\s*mariage|livret\s*de\s*famille|married\s*(?:moroccan\s*)?couples/i.test(
      policyText
    )
  ) {
    coupleIdPolicy = 'marriage-cert-for-moroccans';
  } else if (/all\s*couples\s*welcome/i.test(policyText)) {
    coupleIdPolicy = 'all-welcome-id-required';
  }

  return {
    hasHeatedPool,
    hasAirportTransfer,
    acceptsCmiCard,
    has24hReception,
    hasWorkspace,
    dietaryOptions,
    coupleIdPolicy,
  };
}

function formatFieldLine(key: keyof StayFitFieldValues, val: unknown): string {
  if (key === 'dietaryOptions') {
    const arr = Array.isArray(val) ? val : [];
    const formatted = arr.map((v) => `'${v}'`).join(', ');
    return `${key}: [${formatted}],`;
  }
  if (key === 'coupleIdPolicy') {
    return `${key}: '${val}',`;
  }
  return `${key}: ${val === null ? 'null' : String(val)},`;
}

// ── Scanner helpers (same AST-safe lexer pattern as add-reviews-holder.ts) ──

interface Edit {
  pos: number;
  text: string;
}

interface Tally {
  filesScanned: number;
  filesUpdated: number;
  listingsUpdated: number;
  fieldsInserted: number;
  promoted: Record<keyof StayFitFieldValues, number>;
}

function skipQuotedString(src: string, i: number): number {
  const quote = src[i];
  i++;
  while (i < src.length) {
    if (src[i] === '\\') {
      i += 2;
      continue;
    }
    if (src[i] === quote) return i + 1;
    i++;
  }
  return src.length;
}

function skipTemplateLiteral(src: string, i: number): number {
  i++;
  while (i < src.length) {
    if (src[i] === '\\') {
      i += 2;
      continue;
    }
    if (src[i] === '`') return i + 1;
    if (src[i] === '$' && src[i + 1] === '{') {
      i += 2;
      let exprDepth = 1;
      while (i < src.length && exprDepth > 0) {
        if (src[i] === "'" || src[i] === '"') {
          i = skipQuotedString(src, i);
          continue;
        }
        if (src[i] === '`') {
          i = skipTemplateLiteral(src, i);
          continue;
        }
        if (src[i] === '/' && src[i + 1] === '/') {
          const nl = src.indexOf('\n', i);
          i = nl === -1 ? src.length : nl + 1;
          continue;
        }
        if (src[i] === '/' && src[i + 1] === '*') {
          const end = src.indexOf('*/', i + 2);
          i = end === -1 ? src.length : end + 2;
          continue;
        }
        if (src[i] === '{') exprDepth++;
        else if (src[i] === '}') exprDepth--;
        i++;
      }
      continue;
    }
    i++;
  }
  return src.length;
}

const isIdentStart = (ch: string) => /[A-Za-z_$]/.test(ch);
const isIdentPart = (ch: string) => /[A-Za-z0-9_$]/.test(ch);

function processFileContent(
  src: string,
  byId: Map<string, any>,
  tally: Tally
): { updated: string; listingsTouched: number } {
  const edits: Edit[] = [];
  let listingsTouched = 0;

  let i = 0;
  let globalBrace = 0;
  let globalBracket = 0;
  let globalParen = 0;

  let waitingForExportArrayEq = false;
  let waitingForExportArrayOpen = false;
  let inExportArray = false;
  let exportArrayBracketDepth = 0;

  let inListingObj = false;
  let objBraceDepth = 0;
  let objBracketDepth = 0;
  let listingId = '';
  let readingIdValue = false;
  let existingKeys = new Set<string>();
  let expectPropKey = false;
  let propIndent = '    ';
  let lastSignificantCharPos = -1;
  let lastSignificantChar = '';

  const skipWSAndComments = (pos: number): number => {
    while (pos < src.length) {
      const c = src[pos];
      if (c === ' ' || c === '\t' || c === '\r' || c === '\n') {
        pos++;
      } else if (c === '/' && src[pos + 1] === '/') {
        const nl = src.indexOf('\n', pos);
        pos = nl === -1 ? src.length : nl + 1;
      } else if (c === '/' && src[pos + 1] === '*') {
        const end = src.indexOf('*/', pos + 2);
        pos = end === -1 ? src.length : end + 2;
      } else {
        break;
      }
    }
    return pos;
  };

  while (i < src.length) {
    const ch = src[i];

    if (ch === '/' && src[i + 1] === '/') {
      const nl = src.indexOf('\n', i);
      i = nl === -1 ? src.length : nl + 1;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? src.length : end + 2;
      continue;
    }

    if (ch === "'" || ch === '"') {
      const next = skipQuotedString(src, i);
      const rawStr = src.slice(i + 1, next - 1);
      if (inListingObj) {
        if (readingIdValue && objBraceDepth === 1 && objBracketDepth === 0) {
          listingId = rawStr;
          readingIdValue = false;
        } else if (objBraceDepth === 1 && objBracketDepth === 0 && expectPropKey) {
          const afterKey = skipWSAndComments(next);
          if (src[afterKey] === ':') {
            existingKeys.add(rawStr);
            if (rawStr === 'id') readingIdValue = true;
          }
          expectPropKey = false;
        }
        lastSignificantCharPos = next - 1;
        lastSignificantChar = src[next - 1];
      } else if (!inExportArray) {
        waitingForExportArrayEq = false;
        waitingForExportArrayOpen = false;
      }
      i = next;
      continue;
    }

    if (ch === '`') {
      const next = skipTemplateLiteral(src, i);
      if (inListingObj) {
        readingIdValue = false;
        lastSignificantCharPos = next - 1;
        lastSignificantChar = src[next - 1];
        expectPropKey = false;
      } else if (!inExportArray) {
        waitingForExportArrayEq = false;
        waitingForExportArrayOpen = false;
      }
      i = next;
      continue;
    }

    if (inListingObj) {
      if (ch === '{') {
        objBraceDepth++;
        readingIdValue = false;
        lastSignificantCharPos = i;
        lastSignificantChar = '{';
        expectPropKey = false;
        i++;
        continue;
      }
      if (ch === '}') {
        objBraceDepth--;
        if (objBraceDepth === 0) {
          const listing = listingId ? byId.get(listingId) : undefined;
          if (listing) {
            const values = inferVerifiedFields(listing);
            const missingLines: string[] = [];
            for (const key of TARGET_KEYS) {
              if (!existingKeys.has(key)) {
                missingLines.push(`${propIndent}${formatFieldLine(key, values[key])}`);
                tally.fieldsInserted++;
                const v = values[key];
                if (
                  v === true ||
                  v === false ||
                  (Array.isArray(v) && v.length > 0) ||
                  (key === 'coupleIdPolicy' && v !== 'check-directly')
                ) {
                  tally.promoted[key]++;
                }
              }
            }

            if (missingLines.length > 0) {
              if (
                lastSignificantChar &&
                lastSignificantChar !== ',' &&
                lastSignificantChar !== '{'
              ) {
                edits.push({ pos: lastSignificantCharPos + 1, text: ',' });
              }
              const lineStart = src.lastIndexOf('\n', i) + 1;
              const beforeClosingOnLine = src.slice(lineStart, i);
              const insertPos = /^[ \t]*$/.test(beforeClosingOnLine) ? lineStart : i;
              const prefixNewline = insertPos === i ? '\n' : '';
              const headerComment =
                existingKeys.size > 0 && missingLines.length === TARGET_KEYS.length
                  ? `${propIndent}// Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)\n`
                  : '';
              edits.push({
                pos: insertPos,
                text: `${prefixNewline}${headerComment}${missingLines.join('\n')}\n`,
              });
              listingsTouched++;
              tally.listingsUpdated++;
            }
          }
          inListingObj = false;
          i++;
          continue;
        }
        lastSignificantCharPos = i;
        lastSignificantChar = '}';
        i++;
        continue;
      }
      if (ch === '[') {
        objBracketDepth++;
        readingIdValue = false;
        lastSignificantCharPos = i;
        lastSignificantChar = '[';
        expectPropKey = false;
        i++;
        continue;
      }
      if (ch === ']') {
        objBracketDepth--;
        lastSignificantCharPos = i;
        lastSignificantChar = ']';
        i++;
        continue;
      }
      if (ch === ',' && objBraceDepth === 1 && objBracketDepth === 0) {
        expectPropKey = true;
        readingIdValue = false;
        lastSignificantCharPos = i;
        lastSignificantChar = ',';
        i++;
        continue;
      }

      if (objBraceDepth === 1 && objBracketDepth === 0 && expectPropKey && isIdentStart(ch)) {
        let end = i + 1;
        while (end < src.length && isIdentPart(src[end])) end++;
        const ident = src.slice(i, end);
        const afterIdent = skipWSAndComments(end);
        if (src[afterIdent] === ':') {
          existingKeys.add(ident);
          if (ident === 'id') {
            readingIdValue = true;
          }
          const lineStart = src.lastIndexOf('\n', i) + 1;
          const leading = src.slice(lineStart, i);
          if (/^[ \t]+$/.test(leading) && ident === 'id') {
            propIndent = leading;
          } else if (/^[ \t]+$/.test(leading) && propIndent === '    ') {
            propIndent = leading;
          }
          expectPropKey = false;
        }
        lastSignificantCharPos = end - 1;
        lastSignificantChar = src[end - 1];
        i = end;
        continue;
      }

      if (!/\s/.test(ch)) {
        if (expectPropKey && ch !== ',') {
          expectPropKey = false;
        }
        lastSignificantCharPos = i;
        lastSignificantChar = ch;
      }
      i++;
      continue;
    }

    if (inExportArray) {
      if (ch === '[') {
        exportArrayBracketDepth++;
        i++;
        continue;
      }
      if (ch === ']') {
        exportArrayBracketDepth--;
        if (exportArrayBracketDepth === 0) inExportArray = false;
        i++;
        continue;
      }
      if (ch === '{' && exportArrayBracketDepth === 1) {
        inListingObj = true;
        objBraceDepth = 1;
        objBracketDepth = 0;
        listingId = '';
        readingIdValue = false;
        existingKeys = new Set<string>();
        expectPropKey = true;
        propIndent = '    ';
        lastSignificantCharPos = i;
        lastSignificantChar = '{';
        i++;
        continue;
      }
      i++;
      continue;
    }

    if (ch === '{') {
      globalBrace++;
      i++;
      continue;
    }
    if (ch === '}') {
      globalBrace = Math.max(0, globalBrace - 1);
      i++;
      continue;
    }
    if (ch === '(') {
      globalParen++;
      i++;
      continue;
    }
    if (ch === ')') {
      globalParen = Math.max(0, globalParen - 1);
      i++;
      continue;
    }
    if (ch === '[') {
      if (waitingForExportArrayOpen && globalBrace === 0 && globalParen === 0) {
        waitingForExportArrayOpen = false;
        inExportArray = true;
        exportArrayBracketDepth = 1;
        i++;
        continue;
      }
      globalBracket++;
      i++;
      continue;
    }
    if (ch === ']') {
      globalBracket = Math.max(0, globalBracket - 1);
      i++;
      continue;
    }

    if (
      waitingForExportArrayEq &&
      ch === '=' &&
      src[i + 1] !== '>' &&
      globalBrace === 0 &&
      globalParen === 0 &&
      globalBracket === 0
    ) {
      waitingForExportArrayEq = false;
      waitingForExportArrayOpen = true;
      i++;
      continue;
    }

    if (waitingForExportArrayOpen && !/\s/.test(ch)) {
      waitingForExportArrayOpen = false;
    }

    if (ch === ';') {
      waitingForExportArrayEq = false;
      waitingForExportArrayOpen = false;
      i++;
      continue;
    }

    if (globalBrace === 0 && globalBracket === 0 && globalParen === 0 && isIdentStart(ch)) {
      let end = i + 1;
      while (end < src.length && isIdentPart(src[end])) end++;
      const word = src.slice(i, end);
      if (word === 'export') {
        const afterExport = skipWSAndComments(end);
        const rest = src.slice(afterExport);
        if (/^(const|let|var|default)\b/.test(rest)) {
          waitingForExportArrayEq = true;
        }
      }
      i = end;
      continue;
    }

    i++;
  }

  if (edits.length === 0) {
    return { updated: src, listingsTouched: 0 };
  }

  edits.sort((a, b) => b.pos - a.pos);
  let result = src;
  for (const edit of edits) {
    result = result.slice(0, edit.pos) + edit.text + result.slice(edit.pos);
  }
  return { updated: result, listingsTouched };
}

// ── Main Execution ───────────────────────────────────────────────────────

const byId = new Map<string, any>();
for (const l of SLEEP_MASTER) {
  if (l?.id) byId.set(String(l.id), l);
}

const files = fs
  .readdirSync(SLEEP_DIR)
  .filter((f) => f.endsWith('.sleep.ts') && !f.startsWith('template.'))
  .sort()
  .map((f) => path.join(SLEEP_DIR, f));

const tally: Tally = {
  filesScanned: files.length,
  filesUpdated: 0,
  listingsUpdated: 0,
  fieldsInserted: 0,
  promoted: {
    hasHeatedPool: 0,
    hasAirportTransfer: 0,
    acceptsCmiCard: 0,
    has24hReception: 0,
    hasWorkspace: 0,
    dietaryOptions: 0,
    coupleIdPolicy: 0,
  },
};

for (const filePath of files) {
  const original = fs.readFileSync(filePath, 'utf-8');
  const { updated, listingsTouched } = processFileContent(original, byId, tally);
  if (listingsTouched > 0 && updated !== original) {
    fs.writeFileSync(filePath, updated, 'utf-8');
    tally.filesUpdated++;
    const rel = path.relative(ROOT_DIR, filePath);
    console.log(`  [UPDATED] ${rel}: ${listingsTouched} stays enriched`);
  }
}

console.log('\n=============================================================');
console.log('Stay-Fit Listing Fields Enrichment Complete');
console.log('=============================================================');
console.log(`Files scanned:    ${tally.filesScanned}`);
console.log(`Files updated:    ${tally.filesUpdated}`);
console.log(`Stays updated:    ${tally.listingsUpdated}`);
console.log(`Fields inserted:  ${tally.fieldsInserted}`);
console.log('Verified factual values promoted (non-null / non-empty):');
for (const [k, count] of Object.entries(tally.promoted)) {
  console.log(`  - ${k}: ${count}`);
}
