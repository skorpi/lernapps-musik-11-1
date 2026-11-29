// Shared music theory for the church-mode pages: the major keys up to five accidentals, the spelling of their scales
// in German note names, and the six church modes as steps I–VI of a major scale. Used by Kirchentonleiter.ts and by
// scripts/kirchentonleitern.ts (which writes src/data/kirchentonleitern.yaml).

export const STAMMTOENE = ["c", "d", "e", "f", "g", "a", "h"] as const;
export type Stammton = (typeof STAMMTOENE)[number];

/** A tone: its letter and its accidental (1 sharp, -1 flat, 0 none). */
export interface Ton {
  stamm: Stammton;
  vz: number;
}

export interface Modus {
  stufe: number;
  roemisch: string;
  name: string;
  /** The tones (1–8) after which a half step follows: between tone a and a+1. */
  halbtoene: [number, number];
}

export const MODI: readonly Modus[] = [
  { stufe: 1, roemisch: "I", name: "Ionisch", halbtoene: [3, 7] },
  { stufe: 2, roemisch: "II", name: "Dorisch", halbtoene: [2, 6] },
  { stufe: 3, roemisch: "III", name: "Phrygisch", halbtoene: [1, 5] },
  { stufe: 4, roemisch: "IV", name: "Lydisch", halbtoene: [4, 7] },
  { stufe: 5, roemisch: "V", name: "Mixolydisch", halbtoene: [3, 6] },
  { stufe: 6, roemisch: "VI", name: "Äolisch", halbtoene: [2, 5] },
];

/** The major keys up to five accidentals: tonic and number of sharps (positive) or flats (negative). */
export const DURTONARTEN: readonly { grundton: Ton; vorzeichen: number }[] = [
  { grundton: { stamm: "c", vz: 0 }, vorzeichen: 0 },
  { grundton: { stamm: "g", vz: 0 }, vorzeichen: 1 },
  { grundton: { stamm: "d", vz: 0 }, vorzeichen: 2 },
  { grundton: { stamm: "a", vz: 0 }, vorzeichen: 3 },
  { grundton: { stamm: "e", vz: 0 }, vorzeichen: 4 },
  { grundton: { stamm: "h", vz: 0 }, vorzeichen: 5 },
  { grundton: { stamm: "f", vz: 0 }, vorzeichen: -1 },
  { grundton: { stamm: "h", vz: -1 }, vorzeichen: -2 },
  { grundton: { stamm: "e", vz: -1 }, vorzeichen: -3 },
  { grundton: { stamm: "a", vz: -1 }, vorzeichen: -4 },
  { grundton: { stamm: "d", vz: -1 }, vorzeichen: -5 },
];

const KREUZE: readonly Stammton[] = ["f", "c", "g", "d", "a", "e", "h"];
const BE: readonly Stammton[] = ["h", "e", "a", "d", "g", "c", "f"];

/** The accidental a key signature gives to a letter. */
export function vorzeichenFuer(stamm: Stammton, vorzeichen: number): number {
  if (vorzeichen > 0) return KREUZE.slice(0, vorzeichen).includes(stamm) ? 1 : 0;
  if (vorzeichen < 0) return BE.slice(0, -vorzeichen).includes(stamm) ? -1 : 0;
  return 0;
}

/** The German name of a tone: fis, es, as, b, cis … */
export function tonname(ton: Ton): string {
  if (ton.vz === 0) return ton.stamm;
  if (ton.vz > 0) return `${ton.stamm}is`;
  if (ton.stamm === "h") return "b";
  if (ton.stamm === "e" || ton.stamm === "a") return `${ton.stamm}s`;
  return `${ton.stamm}es`;
}

/** The name with a capital first letter, as in a key name: Fis, Es, B. */
export const gross = (name: string): string => name.charAt(0).toUpperCase() + name.slice(1);

/** The seven tones of the major scale of `grundton` with `vorzeichen`. */
export function durtonleiter(grundton: Ton, vorzeichen: number): Ton[] {
  const start = STAMMTOENE.indexOf(grundton.stamm);
  return Array.from({ length: 7 }, (_, i) => {
    const stamm = STAMMTOENE[(start + i) % 7] ?? "c";
    return { stamm, vz: vorzeichenFuer(stamm, vorzeichen) };
  });
}

/** The key signature in words: „keine Vorzeichen“, „1 ♯ (fis)“, „3 ♭ (b, es, as)“. */
export function vorzeichenText(vorzeichen: number): string {
  if (vorzeichen === 0) return "keine Vorzeichen";
  const liste = (vorzeichen > 0 ? KREUZE : BE)
    .slice(0, Math.abs(vorzeichen))
    .map((stamm) => tonname({ stamm, vz: vorzeichen > 0 ? 1 : -1 }));
  return `${Math.abs(vorzeichen)} ${vorzeichen > 0 ? "♯" : "♭"} (${liste.join(", ")})`;
}

/** Half steps from c of a tone (c = 0 … h = 11), for checking steps. */
export function halbtonzahl(ton: Ton): number {
  const basis = [0, 2, 4, 5, 7, 9, 11][STAMMTOENE.indexOf(ton.stamm)] ?? 0;
  return basis + ton.vz;
}
