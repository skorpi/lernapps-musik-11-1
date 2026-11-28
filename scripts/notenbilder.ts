// Zeichnet die Notenbilder der App als SVG nach src/images/. Aufruf: node scripts/notenbilder.ts
// Choralnoten: schwarze Notenköpfe ohne Hals im Violinschlüssel, Silben darunter, Melisma-Linie nach einer Silbe.
// Heller Papierhintergrund, damit die Bilder auch im Dunkelmodus lesbar sind (sie werden als <img> eingebunden).
import { writeFileSync } from "node:fs";

/** Ein Ton als deutscher Tonname mit Oktavlage, z. B. "d'", "c''", "a'". */
type Ton = string;

/** Eine Silbe mit den Tönen, die auf ihr gesungen werden. */
interface Silbe {
  text: string;
  toene: Ton[];
}

interface Notenbild {
  datei: string;
  silben: Silbe[];
  /** Markiert Töne mit einer Klammer darüber und einer Beschriftung (Indizes über alle Töne, einschließlich). */
  klammern?: { von: number; bis: number; text: string }[];
}

const LINIE = 10; // Abstand der Notenlinien
const OBEN = 34; // y der obersten Linie
const UNTEN = OBEN + 4 * LINIE; // y der untersten Linie (e')
const LINKS = 52; // x des ersten Tons
const SCHRITT = 30; // Abstand der Töne
const PAPIER = "#fffdf7";
const GROESSE = 1.5; // Anzeigegröße gegenüber den Zeichenkoordinaten
const TINTE = "#1b1b1b";

const STAMM = ["c", "d", "e", "f", "g", "a", "h"] as const;

/** Diatonischer Abstand zum e' (unterste Linie = 0, ein Schritt = halber Linienabstand). */
export function stufe(ton: Ton): number {
  const name = ton.replace(/'/g, "");
  const index = STAMM.indexOf(name as (typeof STAMM)[number]);
  if (index < 0) throw new Error(`unbekannter Ton: ${ton}`);
  const striche = (ton.match(/'/g) ?? []).length;
  // c' = Stufe -2 (eine Hilfslinie unter dem System)
  return (striche - 1) * 7 + index - 2;
}

const yVon = (s: number): number => UNTEN - (s * LINIE) / 2;

function violinschluessel(x: number): string {
  // Eigene, vereinfachte Form des Violinschlüssels; die Schnecke liegt um die g'-Linie.
  const g = yVon(2);
  const d = [
    `M${x - 3} ${UNTEN + 14}`,
    `C${x - 6} ${UNTEN + 19} ${x + 2} ${UNTEN + 22} ${x + 4} ${UNTEN + 15}`,
    `L${x + 6} ${OBEN - 14}`,
    `C${x + 6.5} ${OBEN - 22} ${x + 14} ${OBEN - 22} ${x + 11} ${OBEN - 12}`,
    `C${x + 8} ${OBEN - 3} ${x - 6} ${OBEN + 8} ${x - 6} ${g - 6}`,
    `C${x - 6} ${g + 6} ${x + 6} ${g + 10} ${x + 11} ${g + 3}`,
    `C${x + 15} ${g - 3} ${x + 10} ${g - 11} ${x + 3} ${g - 9}`,
    `C${x - 2} ${g - 7} ${x - 1} ${g + 1} ${x + 3} ${g + 1}`,
  ].join(" ");
  return (
    `<path d="${d}" fill="none" stroke="${TINTE}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<circle cx="${x - 3}" cy="${UNTEN + 14}" r="2.6" fill="${TINTE}"/>`
  );
}

function notenkopf(x: number, s: number): string {
  const y = yVon(s);
  let hilfslinien = "";
  for (let h = -2; h >= s; h -= 2) hilfslinien += linie(x - 9, x + 9, yVon(h));
  for (let h = 10; h <= s; h += 2) hilfslinien += linie(x - 9, x + 9, yVon(h));
  return (
    hilfslinien + `<ellipse cx="${x}" cy="${y}" rx="5.6" ry="4.1" transform="rotate(-20 ${x} ${y})" fill="${TINTE}"/>`
  );
}

const linie = (x1: number, x2: number, y: number): string =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${TINTE}" stroke-width="1"/>`;

const esc = (t: string): string => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function zeichne(bild: Notenbild): string {
  const anzahl = bild.silben.reduce((n, s) => n + s.toene.length, 0);
  const breite = LINKS + anzahl * SCHRITT;
  const textY = UNTEN + 38;
  // Freier Rand unten: Dort legt die Seite das Lizenz-Schildchen über das Bild.
  const hoehe = textY + 58;
  const teile: string[] = [];
  teile.push(`<rect x="0" y="0" width="${breite}" height="${hoehe}" rx="6" fill="${PAPIER}"/>`);
  for (let i = 0; i < 5; i++) teile.push(linie(6, breite - 8, OBEN + i * LINIE));
  teile.push(violinschluessel(22));
  let n = 0;
  const xVon = (i: number): number => LINKS + i * SCHRITT;
  for (const silbe of bild.silben) {
    const erster = n;
    for (const ton of silbe.toene) {
      teile.push(notenkopf(xVon(n), stufe(ton)));
      n++;
    }
    const x = xVon(erster);
    teile.push(
      `<text x="${x}" y="${textY}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="${TINTE}">${esc(silbe.text)}</text>`,
    );
    if (silbe.toene.length > 1) {
      const breiteText = silbe.text.length * 5 + 5;
      teile.push(
        `<line x1="${x + breiteText}" y1="${textY + 1}" x2="${xVon(n - 1) + 4}" y2="${textY + 1}" stroke="${TINTE}" stroke-width="1"/>`,
      );
    }
  }
  for (const k of bild.klammern ?? []) {
    const x1 = xVon(k.von) - 7;
    const x2 = xVon(k.bis) + 7;
    const y = 12;
    teile.push(
      `<path d="M${x1} ${y + 6} V${y} H${x2} V${y + 6}" fill="none" stroke="${TINTE}" stroke-width="1.2"/>` +
        `<text x="${(x1 + x2) / 2}" y="${y - 3}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="${TINTE}">${esc(k.text)}</text>`,
    );
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${breite * GROESSE}" height="${hoehe * GROESSE}" viewBox="0 0 ${breite} ${hoehe}">` +
    teile.join("") +
    `</svg>\n`
  );
}

/** Kurzform: "Di:f' es:e' i:f'" – Silbe, Doppelpunkt, Töne mit Komma. */
export function silben(kurz: string): Silbe[] {
  return kurz
    .trim()
    .split(/\s+/)
    .map((teil) => {
      const [text, toene] = teil.split(":");
      if (text === undefined || toene === undefined) throw new Error(`falsche Silbe: ${teil}`);
      return { text: text.replace(/_/g, " "), toene: toene.split(",") };
    });
}

export const BILDER: Notenbild[] = [
  // Dies irae, 1. Vers, Anfang (gemeinfrei, 13. Jh.): syllabisch
  {
    datei: "dies-irae-anfang.svg",
    silben: silben("Di-:f' es:e' i-:f' rae,:d' di-:e' es:c' il-:d' la:d'"),
  },
  // Melisma im Stil eines Alleluia-Jubilus (eigene Melodie, dorisch)
  {
    datei: "alleluia-melisma.svg",
    silben: silben("Al-:d' le-:f' lu-:g',a' ia:a',c'',d'',c'',a',g',a',f',g',e',f',e',d'"),
  },
  // Kyrie mit Melisma auf „e“ (eigene Melodie, dorisch)
  {
    datei: "kyrie-melisma.svg",
    silben: silben("Ky-:d' ri-:f',g',f' e:e',f',g',a',g',f',e',f',e',d'"),
  },
];

/**
 * Eine Klaviatur von c' bis c'' mit beschrifteten weißen Tasten. Zwischen den Tasten unten steht der Schritt
 * („1“ = Ganzton, „½“ = Halbton); Halbtonschritte sind zusätzlich grau hinterlegt.
 */
export function klaviatur(): string {
  const weiss = ["c", "d", "e", "f", "g", "a", "h", "c"];
  const halbtonNach = new Set([2, 6]); // e–f und h–c
  const tb = 40; // Breite einer weißen Taste
  const th = 120; // Höhe einer weißen Taste
  const x0 = 10;
  const y0 = 10;
  const breite = x0 * 2 + weiss.length * tb;
  const hoehe = y0 + th + 64;
  const teile: string[] = [`<rect x="0" y="0" width="${breite}" height="${hoehe}" rx="6" fill="${PAPIER}"/>`];
  weiss.forEach((name, i) => {
    const x = x0 + i * tb;
    teile.push(
      `<rect x="${x}" y="${y0}" width="${tb}" height="${th}" fill="#ffffff" stroke="${TINTE}" stroke-width="1.5"/>`,
    );
    teile.push(
      `<text x="${x + tb / 2}" y="${y0 + th - 10}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="${TINTE}">${name}</text>`,
    );
  });
  // schwarze Tasten nach c, d, f, g, a
  for (const i of [0, 1, 3, 4, 5]) {
    const x = x0 + (i + 1) * tb - 12;
    teile.push(`<rect x="${x}" y="${y0}" width="24" height="${th * 0.6}" fill="${TINTE}"/>`);
  }
  for (let i = 0; i < weiss.length - 1; i++) {
    const x = x0 + (i + 1) * tb;
    const y = y0 + th + 22;
    const halb = halbtonNach.has(i);
    if (halb) teile.push(`<rect x="${x - 16}" y="${y - 16}" width="32" height="24" rx="4" fill="#d9d9d9"/>`);
    teile.push(
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="${halb ? "bold" : "normal"}" fill="${TINTE}">${halb ? "½" : "1"}</text>`,
    );
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${breite * GROESSE}" height="${hoehe * GROESSE}" viewBox="0 0 ${breite} ${hoehe}">` +
    teile.join("") +
    `</svg>\n`
  );
}

const ziel = new URL("../src/images/", import.meta.url);
for (const bild of BILDER) writeFileSync(new URL(bild.datei, ziel), zeichne(bild));
writeFileSync(new URL("klaviatur-c-dur.svg", ziel), klaviatur());
console.log(`${BILDER.length + 1} Bilder geschrieben.`);
