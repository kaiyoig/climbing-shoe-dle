// Interactive helper for adding shoes to src/data/shoes.json.
// Usage: npm run add-shoe

import { readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { Asymmetry, Closure, Downturn, Volume, type Shoe } from "../src/Shoe.ts";

const SHOES_PATH = new URL("../src/data/shoes.json", import.meta.url);
const MIN_YEAR = 1900;
const MAX_YEAR = new Date().getFullYear() + 1;

const loadShoes = (): Shoe[] =>
  JSON.parse(readFileSync(SHOES_PATH, "utf8")) as Shoe[];

const saveShoes = (shoes: Shoe[]) =>
  writeFileSync(SHOES_PATH, JSON.stringify(shoes, null, 2) + "\n");

const uniqueSorted = (values: string[]) =>
  [...new Set(values)].sort((a, b) => a.localeCompare(b));

// Tab-completion suggestions for the prompt currently being asked.
let completions: string[] = [];

const rl = createInterface({
  input: stdin,
  output: stdout,
  completer: (line: string): [string[], string] => {
    const hits = completions.filter((c) =>
      c.toLowerCase().startsWith(line.toLowerCase()),
    );
    return [hits.length ? hits : completions, line];
  },
});

// Queue incoming lines so input that arrives early (e.g. a multi-line paste)
// isn't dropped between prompts.
const pendingLines: string[] = [];
let waiting: ((line: string) => void) | null = null;
rl.on("line", (line) => {
  if (waiting) {
    const resolve = waiting;
    waiting = null;
    resolve(line);
  } else {
    pendingLines.push(line);
  }
});
rl.on("close", () => {
  if (waiting) {
    console.log("\nInput closed. Nothing unsaved was written.");
    process.exit(0);
  }
});

function readLine(prompt: string): Promise<string> {
  rl.setPrompt(prompt);
  rl.prompt();
  const queued = pendingLines.shift();
  if (queued !== undefined) {
    if (!stdin.isTTY) stdout.write(queued + "\n");
    return Promise.resolve(queued);
  }
  return new Promise((resolve) => (waiting = resolve));
}

async function ask(
  question: string,
  validate: (answer: string) => string | null = (a) =>
    a ? null : "This field is required.",
  suggestions: string[] = [],
): Promise<string> {
  completions = suggestions;
  try {
    for (;;) {
      const answer = (await readLine(question)).trim();
      const error = validate(answer);
      if (!error) return answer;
      console.log(`  ✗ ${error}`);
    }
  } finally {
    completions = [];
  }
}

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function editDistance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    prev = curr;
  }
  return prev[b.length];
}

/** Existing values that look like a typo or variant of `value`. */
function similarValues(value: string, existing: string[]): string[] {
  const v = normalize(value);
  return existing.filter((e) => {
    const n = normalize(e);
    return n.includes(v) || v.includes(n) || editDistance(n, v) <= 2;
  });
}

/**
 * Free-text prompt that offers existing values via Tab and snaps to their casing.
 * Warns and asks for confirmation when the value isn't already in the list.
 */
async function askWithSuggestions(label: string, existing: string[]) {
  const hint = existing.length ? " (Tab to autocomplete)" : "";
  for (;;) {
    const answer = await ask(`${label}${hint}: `, undefined, existing);
    const match = existing.find(
      (e) => e.toLowerCase() === answer.toLowerCase(),
    );
    if (match) return match;
    if (!existing.length) return answer;

    const kind = label.toLowerCase();
    console.log(`  ⚠ "${answer}" is a new ${kind}.`);
    const similar = similarValues(answer, existing);
    if (similar.length) {
      console.log(`    Did you mean: ${similar.join(", ")}?`);
    }
    if (await confirm(`  Add "${answer}" as a new ${kind}?`, false)) {
      return answer;
    }
  }
}

/** Pick one of a fixed set of values, by number or by (case-insensitive) name. */
async function askChoice<T extends string>(
  label: string,
  options: readonly T[],
): Promise<T> {
  const menu = options.map((o, i) => `${i + 1}) ${o}`).join("  ");
  const resolve = (a: string) =>
    options[Number(a) - 1] ??
    options.find((o) => o.toLowerCase() === a.toLowerCase());
  const answer = await ask(
    `${label} [${menu}]: `,
    (a) => (resolve(a) ? null : `Pick 1-${options.length} or type a value.`),
    [...options],
  );
  return resolve(answer)!;
}

async function askNumber(
  label: string,
  { integer, min, max }: { integer: boolean; min: number; max: number },
): Promise<number> {
  const answer = await ask(`${label}: `, (a) => {
    const n = Number(a);
    if (a === "" || Number.isNaN(n)) return "Enter a number.";
    if (integer && !Number.isInteger(n)) return "Enter a whole number.";
    if (n < min || n > max) return `Must be between ${min} and ${max}.`;
    return null;
  });
  return Number(answer);
}

async function promptShoe(shoes: Shoe[]): Promise<Shoe | null> {
  const brands = uniqueSorted(shoes.map((s) => s.brand));
  const rubbers = uniqueSorted(shoes.map((s) => s.rubber));

  const brand = await askWithSuggestions("Brand", brands);
  const name = await ask("Name: ");

  const duplicate = shoes.find(
    (s) =>
      s.brand.toLowerCase() === brand.toLowerCase() &&
      s.name.toLowerCase() === name.toLowerCase(),
  );
  if (duplicate) {
    console.log(`  ✗ ${duplicate.brand} ${duplicate.name} is already in the list.`);
    return null;
  }

  const rubber = await askWithSuggestions("Rubber", rubbers);
  const asymmetry = await askChoice("Asymmetry", Object.values(Asymmetry));
  const downturn = await askChoice("Downturn", Object.values(Downturn));
  const volume = await askChoice("Volume", Object.values(Volume));
  const closure = await askChoice("Closure", Object.values(Closure));
  const year = await askNumber("Release year", {
    integer: true,
    min: MIN_YEAR,
    max: MAX_YEAR,
  });
  const price = await askNumber("Price (USD)", {
    integer: false,
    min: 0,
    max: 10_000,
  });

  return { name, brand, rubber, asymmetry, downturn, volume, closure, year, price };
}

async function confirm(question: string, defaultYes = true): Promise<boolean> {
  const suffix = defaultYes ? " [Y/n] " : " [y/N] ";
  const answer = (await readLine(question + suffix)).trim().toLowerCase();
  return answer === "" ? defaultYes : answer.startsWith("y");
}

async function main() {
  console.log(`Adding shoes to ${SHOES_PATH.pathname}\n`);

  for (;;) {
    const shoes = loadShoes();
    console.log(`(${shoes.length} shoes currently in the list)`);

    const shoe = await promptShoe(shoes);
    if (shoe) {
      console.log("\n" + JSON.stringify(shoe, null, 2));
      if (await confirm("Save this shoe?")) {
        saveShoes([...shoes, shoe]);
        console.log(`  ✓ Added ${shoe.brand} ${shoe.name}.`);
      } else {
        console.log("  Discarded.");
      }
    }

    if (!(await confirm("\nAdd another shoe?", false))) break;
    console.log();
  }

  rl.close();
}

rl.on("SIGINT", () => {
  console.log("\nCancelled. Nothing unsaved was written.");
  process.exit(0);
});

await main();
