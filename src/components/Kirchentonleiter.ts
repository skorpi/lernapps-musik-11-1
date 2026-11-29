// The logic of Kirchentonleiter.vue: a church-mode scale of eight tones in the treble clef, from a major key up to five
// accidentals. Two kinds of task (prop modus):
// - "bestimmen": the scale is shown with its accidentals; the learner names first name (finalis) and last name (mode).
// - "schreiben": finalis and mode are given, the eight letters stand without accidentals; the learner sets ♭, none or ♯
//   on each note.
// Pure functions, tested by the build over fixed seeds (exercise contract).
import {
  DURTONARTEN,
  MODI,
  type Ton,
  durtonleiter,
  gross,
  tonname,
  vorzeichenFuer,
  type Stammton,
} from "./Tonarten.ts";

export interface Props {
  modus: "bestimmen" | "schreiben";
  task: string;
  mistakes?: readonly string[];
  /** Message for any other wrong answer: with {n} for the number of notes whose accidental is wrong (schreiben). */
  falsch?: string;
}

export interface Task {
  /** Index into DURTONARTEN. */
  dur: number;
  /** Step of the finalis in that major key, 1–6 (= the mode). */
  stufe: number;
}

/** "bestimmen": finalis name and mode name; "schreiben": the accidental of each of the eight notes (-1, 0, 1). */
export type Answer = { finalis: string; name: string } | number[];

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

export function generate(seed: number, _props?: Props): Task {
  const next = random(seed * 7919 + 13);
  // a key with accidentals in most tasks: C major only now and then
  for (;;) {
    const dur = Math.floor(next() * DURTONARTEN.length);
    const stufe = 1 + Math.floor(next() * 6);
    if (dur !== 0 || next() < 0.3) return { dur, stufe };
  }
}

const durVon = (task: Task) => DURTONARTEN[task.dur] ?? { grundton: { stamm: "c" as Stammton, vz: 0 }, vorzeichen: 0 };

/** The eight tones of the scale, from the finalis up to its octave. */
export function toene(task: Task): Ton[] {
  const { grundton, vorzeichen } = durVon(task);
  const leiter = durtonleiter(grundton, vorzeichen);
  return Array.from({ length: 8 }, (_, i) => leiter[(task.stufe - 1 + i) % 7] ?? grundton);
}

export const finalisName = (task: Task): string => gross(tonname(toene(task)[0] ?? { stamm: "c", vz: 0 }));
export const modusName = (task: Task): string => MODI[task.stufe - 1]?.name ?? "";
const durName = (task: Task): string => `${gross(tonname(durVon(task).grundton))}-Dur`;

export function solution(task: Task, props?: Props): Answer {
  if (props?.modus === "schreiben") return toene(task).map((t) => t.vz);
  return { finalis: finalisName(task), name: modusName(task) };
}

const isList = (a: Answer): a is number[] => Array.isArray(a);

export function check(task: Task, answer: Answer): boolean {
  if (isList(answer)) {
    const right = toene(task).map((t) => t.vz);
    return answer.length === 8 && answer.every((v, i) => v === right[i]);
  }
  return answer.finalis === finalisName(task) && answer.name === modusName(task);
}

/** The major key whose tonic has the right letter but no accidental (H-Dur instead of B-Dur), if it exists. */
function falscheDur(task: Task): number[] | undefined {
  const { grundton } = durVon(task);
  if (grundton.vz === 0) return undefined;
  const andere = DURTONARTEN.find((d) => d.grundton.stamm === grundton.stamm && d.grundton.vz === 0);
  if (andere === undefined) return undefined;
  return toene(task).map((t) => vorzeichenFuer(t.stamm, andere.vorzeichen));
}

const name = (stufe: number): string => MODI[(stufe + 5) % 6]?.name ?? "";

/** The answer of each typical mistake of about.mistakes (per kind of task); undefined where none. */
export function mistakes(task: Task, props?: Props): (Answer | undefined)[] {
  const finalis = finalisName(task);
  if (props?.modus === "schreiben") {
    const right = toene(task)
      .map((t) => t.vz)
      .join(",");
    const ohne = toene(task).map(() => 0);
    const dur = falscheDur(task);
    const loesung = toene(task).map((t) => t.vz);
    const letzterOhne = loesung[7] === 0 ? undefined : loesung.map((v, i) => (i === 7 ? 0 : v));
    return [
      ohne.join(",") === right ? undefined : ohne,
      dur === undefined || dur.join(",") === right ? undefined : dur,
      letzterOhne,
    ];
  }
  const durGrundton = durName(task).replace("-Dur", "");
  return [
    { finalis, name: name(task.stufe + 1) },
    { finalis, name: name(task.stufe - 1) },
    durGrundton === finalis ? undefined : { finalis: durGrundton, name: modusName(task) },
  ];
}

export function wrong(task: Task, props?: Props): Answer {
  if (props?.modus === "schreiben") {
    const right = toene(task).map((t) => t.vz);
    return right.map((v, i) => (i === 3 ? (v === 1 ? 0 : v + 1) : v));
  }
  return { finalis: finalisName(task), name: name(task.stufe + 1) };
}

const same = (a: Answer, b: Answer | undefined): boolean => b !== undefined && JSON.stringify(a) === JSON.stringify(b);

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const index = mistakes(task, props).findIndex((m) => same(answer, m));
  if (index >= 0) return props.mistakes?.[index];
  if (props.falsch === undefined) return undefined;
  if (isList(answer)) {
    const right = toene(task).map((t) => t.vz);
    const n = right.filter((v, i) => answer[i] !== v).length;
    return props.falsch.replace("{n}", String(n));
  }
  return props.falsch;
}

export function unanswered(props: Props, _lang?: string): string {
  return props.modus === "schreiben"
    ? "Setze die Vorzeichen und drücke dann „Prüfen“. Ohne Änderung hat keine Note ein Vorzeichen."
    : "Wähle den Grundton und die Kirchentonart.";
}

export function aufgabeText(task: Task, props: Props): string {
  return props.task.replace("{finalis}", finalisName(task)).replace("{name}", modusName(task));
}

const zeichen = (vz: number): string => (vz === 1 ? "♯" : vz === -1 ? "♭" : "");

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const t = toene(task);
  if (props.modus === "schreiben") {
    return {
      task: `${aufgabeText(task, props)} Gegeben sind die Töne ${t.map((x) => x.stamm).join(" – ")}.`,
      solution: `${t.map((x) => tonname(x)).join(" – ")} (Vorzeichen von ${durName(task)})`,
    };
  }
  return {
    task: `${aufgabeText(task, props)} Im Notenbild: ${t.map((x) => `${x.stamm}${zeichen(x.vz)}`).join(" – ")}.`,
    solution: `${finalisName(task)}-${modusName(task)}: ${durName(task)}, ${finalisName(task)} ist die ${task.stufe}. Stufe.`,
  };
}

export function template(props: Props, _lang: string): string {
  return props.modus === "schreiben" ? `${props.task} {Töne}` : `${props.task} {Notenbild}`;
}

export function params(task: Task, props: Props, _lang: string): Record<string, string> {
  const t = toene(task);
  return props.modus === "schreiben"
    ? { Töne: t.map((x) => x.stamm).join(" – "), finalis: finalisName(task), name: modusName(task) }
    : { Notenbild: t.map((x) => `${x.stamm}${zeichen(x.vz)}`).join(" – ") };
}

export function show(answer: Answer, task?: Task, _props?: Props, _lang?: string): string {
  if (isList(answer)) {
    const t = task === undefined ? [] : toene(task);
    return answer.map((v, i) => tonname({ stamm: t[i]?.stamm ?? "c", vz: v })).join(" – ");
  }
  return `${answer.finalis}-${answer.name}`;
}

export const about = {
  task: "Eine Kirchentonleiter aus acht Tönen im Violinschlüssel. Je nach Aufgabe: Das Kind bestimmt eine gezeigte Leiter (Grundton und Kirchentonart wählen) oder schreibt eine verlangte Leiter, indem es an jede der acht Noten ♭, kein Vorzeichen oder ♯ setzt.",
  answer:
    "Bestimmen: Grundton und Kirchentonart aus zwei Listen. Schreiben: das Vorzeichen jeder Note (Antippen wechselt zwischen keinem, ♯ und ♭). Dann „Prüfen“.",
  correct:
    "Bestimmen: Vorname = Finalis, Nachname = Stufe der Finalis in der Dur-Tonart der Vorzeichen. Schreiben: Die Vorzeichen sind die der Dur-Tonart, in der die Finalis die Stufe des Modus ist.",
  mistakes: [
    "Bestimmen: eine Stufe zu viel gezählt. Schreiben: keine Vorzeichen gesetzt.",
    "Bestimmen: eine Stufe zu wenig gezählt. Schreiben: Vorzeichen der Dur-Tonart ohne Vorzeichen am Grundton (z. B. H-Dur statt B-Dur).",
    "Bestimmen: die Dur-Tonart der Vorzeichen als Vornamen genommen. Schreiben: dem letzten Ton (Oktave des Grundtons) das Vorzeichen vergessen.",
  ],
};
