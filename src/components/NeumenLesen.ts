// The logic of NeumenLesen.vue: one neume of the square notation on four lines with a C or F clef. The learner names
// its tones in order (German letter names c d e f g a h, octave not asked). Pure functions, tested by the build over
// fixed seeds (exercise contract).

/** The props the logic needs: the task text and the app's message for each typical mistake. */
export interface Props {
  task: string;
  mistakes?: readonly string[];
}

export type Neume = "punctum" | "virga" | "pes" | "clivis" | "torculus" | "porrectus" | "climacus" | "scandicus";

export const NEUMEN: readonly Neume[] = [
  "punctum",
  "virga",
  "pes",
  "clivis",
  "torculus",
  "porrectus",
  "climacus",
  "scandicus",
];

/** The name of a neume as the page writes it. */
export const NAME: Readonly<Record<Neume, string>> = {
  punctum: "Punctum",
  virga: "Virga",
  pes: "Pes",
  clivis: "Clivis",
  torculus: "Torculus",
  porrectus: "Porrectus",
  climacus: "Climacus",
  scandicus: "Scandicus",
};

export interface Task {
  /** The clef: "c" or "f". */
  clef: "c" | "f";
  /** The line of the clef, 1 (bottom) to 4 (top). */
  line: number;
  neume: Neume;
  /** The place of each tone: 0 = first line, 1 = first space, … 6 = fourth line; -1 below, 7 above. */
  places: number[];
}

/** The letter names of the tones in order. */
export type Answer = string[];

export const LETTERS = ["c", "d", "e", "f", "g", "a", "h"] as const;

/** A small seeded random generator (mulberry32). */
function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = <T>(next: () => number, list: readonly T[]): T => {
  const item = list[Math.floor(next() * list.length)];
  if (item === undefined) throw new Error("empty list");
  return item;
};

/** The steps from the first tone, per neume (in places; one place = one step of the scale). */
function shape(neume: Neume, next: () => number): number[] {
  const step = (): number => pick(next, [1, 2, 3]);
  const small = (): number => pick(next, [1, 2]);
  switch (neume) {
    case "punctum":
    case "virga":
      return [0];
    case "pes":
      return [0, step()];
    case "clivis":
      return [0, -step()];
    case "torculus": {
      const up = step();
      return [0, up, up - step()];
    }
    case "porrectus": {
      const down = step();
      return [0, -down, -down + step()];
    }
    case "climacus": {
      const a = small();
      return [0, -a, -a - small()];
    }
    case "scandicus": {
      const a = small();
      return [0, a, a + small()];
    }
  }
}

/** The task of `seed`: a clef, a neume and its places, all within one place below and above the four lines. */
export function generate(seed: number, _props?: Props): Task {
  const next = random(seed);
  const clef = pick(next, ["c", "c", "f"] as const);
  const line = clef === "c" ? pick(next, [2, 3, 4]) : pick(next, [3, 4]);
  // the first tasks show each neume once, then any
  const neume = seed <= NEUMEN.length ? (NEUMEN[seed - 1] ?? "punctum") : pick(next, NEUMEN);
  for (;;) {
    const steps = shape(neume, next);
    const start = Math.floor(next() * 9) - 1;
    const places = steps.map((s) => start + s);
    if (places.every((p) => p >= -1 && p <= 7)) return { clef, line, neume, places };
  }
}

/** The letter name of the tone at `place` with clef `clef` on `line`. */
export function letter(clef: "c" | "f", line: number, place: number): string {
  const reference = clef === "c" ? 0 : 3; // index of c or f in LETTERS
  const index = (((reference + place - (line - 1) * 2) % 7) + 7) % 7;
  return LETTERS[index] ?? "c";
}

export function solution(task: Task): Answer {
  return task.places.map((p) => letter(task.clef, task.line, p));
}

export function check(task: Task, answer: Answer): boolean {
  const right = solution(task);
  return answer.length === right.length && answer.every((a, i) => a === right[i]);
}

/** Read with the other clef on the same line (C taken for F or F for C). */
const otherClef = (task: Task): Answer => task.places.map((p) => letter(task.clef === "c" ? "f" : "c", task.line, p));

/** The tones in reverse order (read from the wrong end). */
const reversed = (task: Task): Answer => [...solution(task)].reverse();

/** The answer of each typical mistake of about.mistakes; undefined where it equals the solution. */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  const right = solution(task).join(",");
  const a = otherClef(task);
  const b = reversed(task);
  return [a.join(",") === right ? undefined : a, b.join(",") === right ? undefined : b];
}

export function wrong(task: Task): Answer {
  return otherClef(task);
}

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const key = answer.join(",");
  const index = mistakes(task).findIndex((m) => m !== undefined && m.join(",") === key);
  return index < 0 ? undefined : props.mistakes?.[index];
}

/** Where a place lies, in words. */
export function placeName(place: number): string {
  if (place === -1) return "unter der 1. Linie";
  if (place === 7) return "über der 4. Linie";
  return place % 2 === 0 ? `auf der ${place / 2 + 1}. Linie` : `im ${(place + 1) / 2}. Zwischenraum`;
}

const clefName = (task: Task): string => `${task.clef === "c" ? "C" : "F"}-Schlüssel auf der ${task.line}. Linie`;

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const tones = task.places.map((p, i) => `${i + 1}. Ton ${placeName(p)}`).join(", ");
  return {
    task: `${props.task} Im Bild: ${clefName(task)}, ein ${NAME[task.neume]} (${tones}).`,
    solution: solution(task).join(" – "),
  };
}

export function template(props: Props, _lang: string): string {
  return `${props.task} {Schlüssel}, {Neume} ({Töne})`;
}

export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return {
    Schlüssel: clefName(task),
    Neume: NAME[task.neume],
    Töne: task.places.map((p, i) => `${i + 1}. Ton ${placeName(p)}`).join(", "),
  };
}

export function show(answer: Answer, _task?: Task, _props?: Props, _lang?: string): string {
  return answer.join(" – ");
}

export function unanswered(_props?: Props, _lang?: string): string {
  return "Wähle zu jedem Ton einen Tonnamen.";
}

export const about = {
  task: "Das Bild zeigt vier Notenlinien mit einem C- oder F-Schlüssel und eine Neume der Quadratnotation. Das Kind bestimmt die Tonnamen der Töne der Neume der Reihe nach.",
  answer: "Für jeden Ton ein Tonname (c, d, e, f, g, a, h) aus einer Auswahlliste, dann „Prüfen“.",
  correct:
    "Richtig, wenn alle Tonnamen in der richtigen Reihenfolge stimmen. Der Schlüssel zeigt, wo c (C-Schlüssel) oder f (F-Schlüssel) liegt.",
  mistakes: [
    "C- und F-Schlüssel verwechselt: alle Töne um eine Quarte verschoben.",
    "Die Töne in umgekehrter Reihenfolge gelesen, z. B. beim Pes von oben nach unten.",
  ],
};
