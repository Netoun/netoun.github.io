export const TARGET = 404;

export type OperatorId = "add" | "subtract" | "multiply" | "divide";

export interface OperatorInfo {
  id: OperatorId;
  symbol: string;
  mnemonic: string;
  label: string;
}

export const OPERATORS: readonly OperatorInfo[] = [
  { id: "add", symbol: "+", mnemonic: "ADD", label: "addition" },
  { id: "subtract", symbol: "−", mnemonic: "SUB", label: "subtraction" },
  { id: "multiply", symbol: "×", mnemonic: "MUL", label: "multiplication" },
  { id: "divide", symbol: "÷", mnemonic: "DIV", label: "division" },
];

export type Bay =
  | { kind: "number"; index: number }
  | { kind: "operator"; operator: OperatorId }
  | null;

export const BAY_COUNT = 9;
export const NUMBER_BAYS = [0, 2, 4, 6, 8] as const;
export const OPERATOR_BAYS = [1, 3, 5, 7] as const;
export const EMPTY_BAYS: readonly Bay[] = Array.from({ length: BAY_COUNT }, () => null);

export const MAX_SAME_OPERATOR = 3;

export function operatorCounts(bays: readonly Bay[]): Record<OperatorId, number> {
  const counts: Record<OperatorId, number> = { add: 0, subtract: 0, multiply: 0, divide: 0 };
  for (const bay of bays) if (bay?.kind === "operator") counts[bay.operator] += 1;
  return counts;
}

const withinLimit = (chain: readonly Bay[]) =>
  Object.values(operatorCounts(chain)).every((count) => count <= MAX_SAME_OPERATOR);

export const FALLBACK_NUMBERS = [42, 10, 32, 8, 19] as const;

export type RunLine =
  | { kind: "step"; bay: number; mnemonic: string; value: number; acc: number }
  | { kind: "warn"; bay: number; text: string }
  | { kind: "error"; bay: number; text: string }
  | { kind: "result"; acc: number; ok: boolean };

export interface Run {
  lines: RunLine[];
  ok: boolean;
  acc: number | null;
  failAt: number | null;
}

export function apply(acc: number, operator: OperatorId, value: number): number | null {
  if (operator === "add") return acc + value;
  if (operator === "subtract") return acc - value;
  if (operator === "multiply") return acc * value;
  return acc % value === 0 ? acc / value : null;
}

const operatorInfo = (id: OperatorId) => OPERATORS.find((op) => op.id === id) ?? OPERATORS[0];

export function evaluateChain(bays: readonly Bay[], numbers: readonly number[]): Run {
  const lines: RunLine[] = [];
  const fail = (bay: number, text: string): Run => {
    lines.push({ kind: "error", bay, text });
    return { lines, ok: false, acc: null, failAt: bay };
  };

  const first = bays[0];
  if (first?.kind !== "number") return fail(0, "no number in U1");
  let acc = numbers[first.index];
  lines.push({ kind: "step", bay: 0, mnemonic: "LOAD", value: acc, acc });

  for (const bay of OPERATOR_BAYS) {
    const op = bays[bay];
    const next = bays[bay + 1];
    if (op?.kind !== "operator") {
      if (bays.slice(bay + 1).some(Boolean)) {
        lines.push({ kind: "warn", bay, text: "empty, the chain stops here" });
      }
      break;
    }
    const info = operatorInfo(op.operator);
    if (next?.kind !== "number") return fail(bay + 1, `${info.mnemonic} needs a number here`);
    const value = numbers[next.index];
    const result = apply(acc, op.operator, value);
    if (result === null) return fail(bay + 1, `EDIV ${acc} ÷ ${value} is not whole`);
    acc = result;
    lines.push({ kind: "step", bay: bay + 1, mnemonic: info.mnemonic, value, acc });
  }

  const ok = acc === TARGET;
  lines.push({ kind: "result", acc, ok });
  return { lines, ok, acc, failAt: null };
}

export function fullSolutions(numbers: readonly number[]): Bay[][] {
  const found: Bay[][] = [];
  const used = numbers.map(() => false);
  const chain: Bay[] = [];

  const search = (acc: number, depth: number) => {
    if (depth === numbers.length) {
      if (acc === TARGET && withinLimit(chain)) found.push(chain.slice());
      return;
    }
    for (let index = 0; index < numbers.length; index++) {
      if (used[index]) continue;
      used[index] = true;
      for (const { id } of OPERATORS) {
        const next = apply(acc, id, numbers[index]);
        if (next === null) continue;
        chain.push({ kind: "operator", operator: id }, { kind: "number", index });
        search(next, depth + 1);
        chain.length -= 2;
      }
      used[index] = false;
    }
  };

  for (let index = 0; index < numbers.length; index++) {
    used[index] = true;
    chain.push({ kind: "number", index });
    search(numbers[index], 1);
    chain.length = 0;
    used[index] = false;
  }
  return found;
}

function pick(random: () => number, from: number, to: number, count: number): number[] {
  const pool = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

export function drawNumbers(random: () => number): number[] {
  const numbers = [...pick(random, 2, 10, 2), ...pick(random, 11, 50, 3)];
  return pick(random, 0, numbers.length - 1, numbers.length).map((i) => numbers[i]);
}

export interface Puzzle {
  numbers: number[];
  solutions: Bay[][];
}

const usesDivision = (chain: readonly Bay[]) =>
  chain.some((bay) => bay?.kind === "operator" && bay.operator === "divide");

export function readableSolutions(numbers: readonly number[]): Bay[][] {
  return fullSolutions(numbers).filter((chain) => !usesDivision(chain));
}

export function createPuzzle(random: () => number = Math.random, attempts = 400): Puzzle {
  for (let i = 0; i < attempts; i++) {
    const numbers = drawNumbers(random);
    const solutions = readableSolutions(numbers);
    if (solutions.length > 0) return { numbers, solutions };
  }
  return { numbers: [...FALLBACK_NUMBERS], solutions: readableSolutions(FALLBACK_NUMBERS) };
}

export type Feedback = "right" | "elsewhere" | "absent";

const tokenOf = (bay: Bay) =>
  bay === null ? null : bay.kind === "number" ? `n${bay.index}` : `o${bay.operator}`;

export function scoreBays(bays: readonly Bay[], solution: readonly Bay[]): (Feedback | null)[] {
  const tokens = bays.map(tokenOf);
  const wanted = solution.map(tokenOf);
  const scores: (Feedback | null)[] = tokens.map((token, bay) =>
    token === null ? null : token === wanted[bay] ? "right" : "absent",
  );
  const left = new Map<string, number>();
  wanted.forEach((token, bay) => {
    if (token !== null && scores[bay] !== "right") left.set(token, (left.get(token) ?? 0) + 1);
  });
  tokens.forEach((token, bay) => {
    if (token === null || scores[bay] === "right") return;
    const count = left.get(token) ?? 0;
    if (count > 0) {
      scores[bay] = "elsewhere";
      left.set(token, count - 1);
    }
  });
  return scores;
}

const RANK: Record<Feedback, number> = { absent: 0, elsewhere: 1, right: 2 };
const total = (scores: readonly (Feedback | null)[]) =>
  scores.reduce((sum, score) => sum + (score === null ? 0 : 10 ** RANK[score]), 0);

export function scoreNearest(bays: readonly Bay[], solutions: readonly Bay[][]) {
  let best: (Feedback | null)[] = scoreBays(bays, solutions[0] ?? EMPTY_BAYS);
  for (const solution of solutions.slice(1)) {
    const scores = scoreBays(bays, solution);
    if (total(scores) > total(best)) best = scores;
  }
  return best;
}

export function knowledgeOf(
  runs: readonly { bays: readonly Bay[]; scores: readonly (Feedback | null)[] }[],
) {
  const known = new Map<string, Feedback>();
  for (const { bays, scores } of runs) {
    bays.forEach((bay, index) => {
      const token = tokenOf(bay);
      const score = scores[index];
      if (token === null || score === null) return;
      const before = known.get(token);
      if (before === undefined || RANK[score] > RANK[before]) known.set(token, score);
    });
  }
  return {
    number: (index: number) => known.get(`n${index}`) ?? null,
    operator: (id: OperatorId) => known.get(`o${id}`) ?? null,
  };
}
