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
  /** Lied mit Takt: Notenhälse, Taktangabe und Taktstriche nach je `proTakt` Tönen (alle Töne Viertel). */
  takt?: { proTakt: number };
  /** Nach diesen Tönen (Index über alle Töne) steht ein kurzer senkrechter Strich: Einschnitt in der Mitte des Verses. */
  trenner?: number[];
  /** Nach diesen Tönen beginnt eine neue Zeile mit eigenem Notensystem. */
  umbruch?: number[];
  /** Abstand der Töne, wenn die Silben länger sind (Standard: SCHRITT). */
  schritt?: number;
  /** Gibt die Lage dieser Töne in Prozent der Bildgröße aus (für Marker einer labelled-figure). */
  marken?: number[];
  /** Ausgehaltene Töne: eine Linie auf der Höhe von `ton` von Spalte `von` bis `bis` (Hauptstimme im melismatischen Organum). */
  halten?: { von: number; bis: number; ton: Ton }[];
  /** Die Töne jeder Silbe erklingen gleichzeitig (übereinander), z. B. ein Bordun aus Grundton und Quinte. */
  gleichzeitig?: boolean;
  /** Markiert Spalten mit einer Klammer darüber und einer Beschriftung (Indizes über alle Töne, einschließlich). */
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
  const name = stammton(ton);
  const index = STAMM.indexOf(name as (typeof STAMM)[number]);
  if (index < 0) throw new Error(`unbekannter Ton: ${ton}`);
  const striche = (ton.match(/'/g) ?? []).length;
  // c' = Stufe -2 (eine Hilfslinie unter dem System)
  return (striche - 1) * 7 + index - 2;
}

const yVon = (s: number): number => UNTEN - (s * LINIE) / 2;

/** Der Stammton eines Tons: "fis'" → "f", "es'" → "e", "b'" → "h", "as'" → "a". */
export function stammton(ton: Ton): string {
  const name = ton.replace(/'/g, "");
  if (name === "b") return "h";
  if (name === "as" || name === "es") return name[0] ?? "";
  if (name.endsWith("is") || name.endsWith("es")) return name.slice(0, -2);
  return name;
}

/** Das Vorzeichen eines Tons: 1 = Kreuz, -1 = b, 0 = keins. */
export function vorzeichen(ton: Ton): number {
  const name = ton.replace(/'/g, "");
  if (name === "b" || name === "as" || name === "es") return -1;
  if (name.length > 1 && name.endsWith("es")) return -1;
  if (name.length > 1 && name.endsWith("is")) return 1;
  return 0;
}

function kreuz(x: number, y: number): string {
  return (
    `<path d="M${x - 2} ${y - 8} V${y + 8} M${x + 2} ${y - 9} V${y + 7}" stroke="${TINTE}" stroke-width="1.2"/>` +
    `<path d="M${x - 5} ${y - 2} L${x + 5} ${y - 4.5} M${x - 5} ${y + 4} L${x + 5} ${y + 1.5}" stroke="${TINTE}" stroke-width="2.4"/>`
  );
}

function be(x: number, y: number): string {
  return `<path d="M${x - 3} ${y - 12} V${y + 4} C${x + 4} ${y} ${x + 5} ${y - 6} ${x - 3} ${y - 3}" fill="none" stroke="${TINTE}" stroke-width="1.6"/>`;
}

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

function notenkopf(x: number, s: number, ton: Ton = "", hals = false): string {
  const y = yVon(s);
  const v = vorzeichen(ton);
  const zeichen = v === 1 ? kreuz(x - 13, y) : v === -1 ? be(x - 13, y) : "";
  const strich = hals
    ? s >= 4
      ? `<line x1="${x - 5.2}" y1="${y + 1}" x2="${x - 5.2}" y2="${y + 30}" stroke="${TINTE}" stroke-width="1.3"/>`
      : `<line x1="${x + 5.2}" y1="${y - 1}" x2="${x + 5.2}" y2="${y - 30}" stroke="${TINTE}" stroke-width="1.3"/>`
    : "";
  let hilfslinien = "";
  for (let h = -2; h >= s; h -= 2) hilfslinien += linie(x - 9, x + 9, yVon(h));
  for (let h = 10; h <= s; h += 2) hilfslinien += linie(x - 9, x + 9, yVon(h));
  return (
    hilfslinien +
    zeichen +
    strich +
    `<ellipse cx="${x}" cy="${y}" rx="5.6" ry="4.1" transform="rotate(-20 ${x} ${y})" fill="${TINTE}"/>`
  );
}

const linie = (x1: number, x2: number, y: number): string =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${TINTE}" stroke-width="1"/>`;

const esc = (t: string): string => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function zeichne(bild: Notenbild): string {
  const schritt = bild.schritt ?? SCHRITT;
  const trenner = new Set(bild.trenner ?? []);
  const umbruch = new Set(bild.umbruch ?? []);
  const ersterTon = bild.silben[0]?.toene[0] ?? "";
  const links = LINKS + (bild.takt ? 22 : 0) + (vorzeichen(ersterTon) !== 0 ? 12 : 0);
  const zeilenHoehe = UNTEN + 50; // Notensystem mit Text darunter
  // Spalten: jeder Ton eine Spalte, bei „gleichzeitig“ jede Silbe eine Spalte (ihre Töne übereinander)
  const spalteVon: number[] = [];
  let spalten = 0;
  for (const silbe of bild.silben) {
    for (let k = 0; k < silbe.toene.length; k++) spalteVon.push(bild.gleichzeitig ? spalten : spalten + k);
    spalten += bild.gleichzeitig ? 1 : silbe.toene.length;
  }
  // Lage jeder Spalte: Zeile und x; nach einem Trenner oder Taktstrich etwas mehr Platz, nach einem Umbruch neue Zeile
  const lage: { zeile: number; x: number }[] = [];
  let zeile = 0;
  let x = links;
  const zeilenBreite: number[] = [];
  for (let i = 0; i < spalten; i++) {
    lage.push({ zeile, x });
    x += schritt;
    if (trenner.has(i) || (bild.takt && (i + 1) % bild.takt.proTakt === 0)) x += schritt / 2;
    if (umbruch.has(i)) {
      zeilenBreite.push(x);
      zeile++;
      x = links;
    }
  }
  zeilenBreite.push(x);
  const breite = Math.max(...zeilenBreite);
  const zeilen = zeilenBreite.length;
  const pos = (spalte: number): { zeile: number; x: number } => lage[spalte] ?? { zeile: 0, x: 0 };
  // Freier Rand unten: Dort legt die Seite das Lizenz-Schildchen über das Bild.
  const oben = bild.klammern ? 18 : 0;
  const hoehe = oben + zeilen * zeilenHoehe + 46;
  const textY = UNTEN + 38;
  const dy = (z: number): number => oben + z * zeilenHoehe;
  const teile: string[] = [`<rect x="0" y="0" width="${breite}" height="${hoehe}" rx="6" fill="${PAPIER}"/>`];
  for (let z = 0; z < zeilen; z++) {
    const inhalt: string[] = [];
    for (let i = 0; i < 5; i++) inhalt.push(linie(6, breite - 8, OBEN + i * LINIE));
    inhalt.push(violinschluessel(22));
    if (bild.takt && z === 0) {
      const zahl = (t: string, y: number): string =>
        `<text x="52" y="${y}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="${TINTE}">${t}</text>`;
      inhalt.push(zahl(String(bild.takt.proTakt), OBEN + 18) + zahl("4", OBEN + 38));
    }
    teile.push(`<g transform="translate(0 ${dy(z)})">${inhalt.join("")}</g>`);
  }
  let n = 0;
  for (const silbe of bild.silben) {
    const erster = spalteVon[n] ?? 0;
    for (const ton of silbe.toene) {
      const spalte = spalteVon[n] ?? 0;
      const p = pos(spalte);
      const stueck: string[] = [notenkopf(p.x, stufe(ton), ton, bild.takt !== undefined)];
      const letzterDerSpalte = spalteVon[n + 1] !== spalte;
      const strichNach =
        letzterDerSpalte && ((bild.takt && (spalte + 1) % bild.takt.proTakt === 0) || trenner.has(spalte));
      if (strichNach) {
        const xt = p.x + (schritt * 3) / 4;
        const kurz = trenner.has(spalte) ? 10 : 0;
        stueck.push(
          `<line x1="${xt}" y1="${OBEN + kurz}" x2="${xt}" y2="${UNTEN - kurz}" stroke="${TINTE}" stroke-width="1.5"/>`,
        );
      }
      teile.push(`<g transform="translate(0 ${dy(p.zeile)})">${stueck.join("")}</g>`);
      n++;
    }
    const letzte = spalteVon[n - 1] ?? erster;
    const p0 = pos(erster);
    const pn = pos(letzte);
    let text = `<text x="${p0.x}" y="${textY}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="${TINTE}">${esc(silbe.text)}</text>`;
    if (letzte > erster) {
      const breiteText = silbe.text.length * 5 + 5;
      text += `<line x1="${p0.x + breiteText}" y1="${textY + 1}" x2="${pn.x + 4}" y2="${textY + 1}" stroke="${TINTE}" stroke-width="1"/>`;
    }
    teile.push(`<g transform="translate(0 ${dy(p0.zeile)})">${text}</g>`);
  }
  for (const h of bild.halten ?? []) {
    const a = pos(h.von);
    const b = pos(h.bis);
    const yy = yVon(stufe(h.ton));
    teile.push(
      `<g transform="translate(0 ${dy(a.zeile)})"><line x1="${a.x + 7}" y1="${yy}" x2="${b.x + 10}" y2="${yy}" stroke="${TINTE}" stroke-width="2.2"/></g>`,
    );
  }
  for (const k of bild.klammern ?? []) {
    const a = pos(k.von);
    const b = pos(k.bis);
    const x1 = a.x - 8;
    const x2 = b.x + 8;
    const y = dy(a.zeile) + 6;
    teile.push(
      `<path d="M${x1} ${y + 8} V${y} H${x2} V${y + 8}" fill="none" stroke="${TINTE}" stroke-width="1.3"/>` +
        `<text x="${(x1 + x2) / 2}" y="${y - 4}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="${TINTE}">${esc(k.text)}</text>`,
    );
  }
  for (const m of bild.marken ?? []) {
    const p = pos(m);
    const px = Math.round((p.x / breite) * 1000) / 10;
    const py = Math.round(((dy(p.zeile) + OBEN - 14) / hoehe) * 1000) / 10;
    console.log(`${bild.datei}: Ton ${m} bei x ${px} %, y ${py} %`);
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
    schritt: 24,
  },
  // Kyrie mit Melisma auf „e“ (eigene Melodie, dorisch)
  {
    datei: "kyrie-melisma.svg",
    silben: silben("Ky-:d' ri-:f',g',f' e:e',f',g',a',g',f',e',f',e',d'"),
    schritt: 24,
  },
  // Zum Vergleich: ein Lied mit Takt (eigene Melodie, Silben „la“)
  {
    datei: "lied-mit-takt.svg",
    silben: silben("la:c'' la:a' la:g' la:a' la:f' la:g' la:a' la:f' la:g' la:e' la:f' la:d'"),
    takt: { proTakt: 4 },
  },
  // Aufführungspraxis: vier Stimmen eines Arrangements (eigene Melodie, dorisch)
  { datei: "stimme-melodie.svg", silben: silben("_:d' _:f' _:g' _:a' _:g' _:f' _:e' _:d'") },
  {
    datei: "stimme-umspielt.svg",
    silben: silben("_:d' _:e' _:f' _:e' _:g' _:a' _:h' _:a' _:g' _:f' _:e' _:f' _:e' _:d'"),
    schritt: 22,
  },
  { datei: "stimme-bordun.svg", silben: silben("_:d',a' _:d',a' _:d',a' _:d',a'"), gleichzeitig: true, schritt: 60 },
  {
    datei: "stimme-ostinato.svg",
    silben: silben("_:d' _:a' _:a' _:d' _:a' _:a' _:d' _:a' _:a'"),
    klammern: [
      { von: 0, bis: 2, text: "1" },
      { von: 3, bis: 5, text: "2" },
      { von: 6, bis: 8, text: "3" },
    ],
  },
  // Organum: Hauptstimme (Vox principalis) oben, Organalstimme eine Quarte darunter (eigene Melodie)
  {
    datei: "organum-parallel.svg",
    silben: silben("Tu:g',d' pa-:a',e' tris:g',d' sem-:f',c' pi-:g',d' ter-:a',e' nus:a',e' es:g',d'"),
    gleichzeitig: true,
    schritt: 42,
  },
  // Freies Organum: Note gegen Note, oft Gegenbewegung (eigene Melodie)
  {
    datei: "organum-frei.svg",
    silben: silben("Cun-:d',a' cti-:e',g' po-:f',f' tens:e',g' ge-:d',a' ni-:c',g' tor:d',d'"),
    gleichzeitig: true,
    schritt: 42,
  },
  // Melismatisches Organum: viele Töne der Oberstimme über einem ausgehaltenen Ton der Hauptstimme (eigene Melodie)
  {
    datei: "organum-melismatisch.svg",
    silben: silben("Cun-:d',a' _:h' _:c'' _:a' _:h' _:g' _:a' cti-:e',g' _:a' _:h' _:g' _:f' _:g' _:e'"),
    gleichzeitig: true,
    schritt: 24,
    halten: [
      { von: 0, bis: 6, ton: "d'" },
      { von: 7, bis: 13, ton: "e'" },
    ],
  },
  // Es-Lydisch, fertig geschrieben (Tonnamen darunter)
  {
    datei: "es-lydisch.svg",
    silben: silben("es:es' f:f' g:g' a:a' b:b' c:c'' d:d'' es:es''"),
    schritt: 36,
  },
  // Kyrie (eigene Melodie), endet auf g, ohne Vorzeichen
  {
    datei: "kyrie-auf-g.svg",
    silben: silben("Ky-:g' ri-:a' e:c'' e-:h' le-:a' i-:f' son.:g'"),
  },
  // Sanctus (eigene Melodie), endet auf e, ohne Vorzeichen
  {
    datei: "sanctus-auf-e.svg",
    silben: silben("San-:e' ctus:f' Do-:g' mi-:a' nus:g' De-:f' us.:e'"),
  },
  // Psalmton (vereinfacht, 8. Ton) auf den Anfang von Psalm 112 (111) „Beatus vir“
  {
    datei: "psalmton-beatus-vir.svg",
    silben: silben(
      "Be-:g' a-:a' tus:c'' vir:c'' qui:c'' ti-:c'' met:c'' Do-:d'' mi-:c'' num,:c'' in:c'' man-:c'' da-:c'' tis:c'' e-:c'' jus:c'' vo-:a' let:c'' ni-:a' mis.:g'",
    ),
    trenner: [9],
    umbruch: [9],
    schritt: 44,
    marken: [1, 4, 8, 17, 19],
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

// ---------- Schematische Beispiele der Notationsarten (eigene Zeichnungen, keine Abbildungen von Handschriften) ----------

const rahmen = (breite: number, hoehe: number, inhalt: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${breite * GROESSE}" height="${hoehe * GROESSE}" viewBox="0 0 ${breite} ${hoehe}">` +
  `<rect x="0" y="0" width="${breite}" height="${hoehe}" rx="6" fill="${PAPIER}"/>${inhalt}</svg>\n`;

const schrift = (x: number, y: number, t: string, groesse = 16, farbe = TINTE): string =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia, serif" font-size="${groesse}" fill="${farbe}">${esc(t)}</text>`;

const quadrat = (x: number, y: number, a = 9): string =>
  `<rect x="${x - a / 2}" y="${y - a / 2}" width="${a}" height="${a}" fill="${TINTE}"/>`;

/** Ein C-Schlüssel der Quadratnotation, der die Linie bei y umschließt. */
const cSchluessel = (x: number, y: number): string =>
  `<rect x="${x}" y="${y - 9}" width="4" height="18" fill="${TINTE}"/>` +
  `<rect x="${x + 4}" y="${y - 9}" width="7" height="6" fill="${TINTE}"/>` +
  `<rect x="${x + 4}" y="${y + 3}" width="7" height="6" fill="${TINTE}"/>`;

/** Silben unter einem Bild; Rand unten für das Lizenz-Schildchen. */
const silbenZeile = (y: number, silbenListe: [number, string][]): string =>
  silbenListe.map(([x, t]) => schrift(x, y, t)).join("");

export function notationNeumen(): string {
  // Zeichen über dem Text, ohne Linien: zeigen nur die Richtung der Melodie
  const z = [
    `<path d="M40 52 L52 30" stroke="${TINTE}" stroke-width="2.4" stroke-linecap="round"/>`, // Virga
    `<path d="M86 46 Q92 56 98 40 L104 26" fill="none" stroke="${TINTE}" stroke-width="2.4" stroke-linecap="round"/>`, // Pes
    `<path d="M140 50 L150 30 L160 52" fill="none" stroke="${TINTE}" stroke-width="2.4" stroke-linecap="round"/>`, // Clivis
    `<path d="M196 40 L208 40" stroke="${TINTE}" stroke-width="2.6" stroke-linecap="round"/>`, // Tractulus
    `<path d="M236 34 L246 26 M244 40 l2 0 M250 48 l2 0" stroke="${TINTE}" stroke-width="2.6" stroke-linecap="round"/>`, // Climacus
  ].join("");
  return rahmen(
    300,
    130,
    z +
      silbenZeile(86, [
        [46, "Al-"],
        [95, "le-"],
        [150, "lu-"],
        [202, "i-"],
        [246, "a"],
      ]),
  );
}

export function notationLinien(): string {
  // Neumen auf zwei farbigen Linien: rote F-Linie, gelbe c-Linie
  const rot = "#c0392b";
  const gelb = "#c99a06";
  const z =
    `<line x1="30" y1="62" x2="290" y2="62" stroke="${rot}" stroke-width="2"/>` +
    `<line x1="30" y1="38" x2="290" y2="38" stroke="${gelb}" stroke-width="2"/>` +
    schrift(18, 67, "F", 16, rot) +
    schrift(18, 43, "c", 16, gelb) +
    `<path d="M56 64 L64 50" stroke="${TINTE}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M100 60 Q106 68 112 52 L118 40" fill="none" stroke="${TINTE}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M156 40 L166 32 L176 50" fill="none" stroke="${TINTE}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M210 50 L222 50" stroke="${TINTE}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M252 62 L262 62" stroke="${TINTE}" stroke-width="2.6" stroke-linecap="round"/>`;
  return rahmen(
    300,
    130,
    z +
      silbenZeile(96, [
        [60, "Al-"],
        [110, "le-"],
        [166, "lu-"],
        [216, "i-"],
        [257, "a"],
      ]),
  );
}

export function notationQuadrat(): string {
  const oben = 26;
  const abstand = 12;
  const y = (platz: number): number => oben + 3 * abstand - (platz * abstand) / 2;
  let z = "";
  for (let i = 0; i < 4; i++) z += linie(10, 290, oben + i * abstand);
  z += cSchluessel(16, y(4));
  z +=
    quadrat(52, y(1)) +
    `<line x1="56.5" y1="${y(1)}" x2="56.5" y2="${y(1) + 20}" stroke="${TINTE}" stroke-width="1.6"/>`;
  z +=
    quadrat(100, y(2)) +
    quadrat(100, y(4)) +
    `<line x1="104.5" y1="${y(2)}" x2="104.5" y2="${y(4)}" stroke="${TINTE}" stroke-width="1.6"/>`;
  z += quadrat(150, y(4)) + quadrat(159, y(3)) + quadrat(168, y(1));
  z += quadrat(212, y(2)) + quadrat(256, y(1));
  return rahmen(
    300,
    130,
    z +
      silbenZeile(96, [
        [54, "Al-"],
        [102, "le-"],
        [159, "lu-"],
        [212, "i-"],
        [256, "a"],
      ]),
  );
}

export function notationMensural(): string {
  // fünf Linien, hohle Rauten mit Hals, keine Taktstriche (weiße Mensuralnotation)
  const oben = 24;
  const abstand = 10;
  const y = (platz: number): number => oben + 4 * abstand - (platz * abstand) / 2;
  let z = "";
  for (let i = 0; i < 5; i++) z += linie(10, 290, oben + i * abstand);
  z += cSchluessel(16, y(4));
  const raute = (x: number, platz: number, hals = true): string => {
    const yy = y(platz);
    return (
      `<polygon points="${x},${yy - 6} ${x + 6},${yy} ${x},${yy + 6} ${x - 6},${yy}" fill="${PAPIER}" stroke="${TINTE}" stroke-width="1.8"/>` +
      (hals ? `<line x1="${x}" y1="${yy - 6}" x2="${x}" y2="${yy - 30}" stroke="${TINTE}" stroke-width="1.4"/>` : "")
    );
  };
  z +=
    raute(52, 3) +
    raute(86, 4) +
    raute(120, 5) +
    raute(154, 4, false) +
    raute(196, 3) +
    raute(230, 2) +
    raute(266, 3, false);
  return rahmen(
    300,
    130,
    z +
      silbenZeile(100, [
        [52, "A-"],
        [103, "gnus"],
        [154, "De-"],
        [213, "i"],
        [266, "qui"],
      ]),
  );
}

export function notationGrafisch(): string {
  const z =
    `<path d="M20 70 Q50 20 80 70 T140 70" fill="none" stroke="${TINTE}" stroke-width="2.4"/>` +
    `<circle cx="170" cy="40" r="12" fill="${TINTE}"/>` +
    `<circle cx="196" cy="70" r="6" fill="none" stroke="${TINTE}" stroke-width="2"/>` +
    `<polygon points="220,80 250,30 280,80" fill="none" stroke="${TINTE}" stroke-width="2.4"/>` +
    `<path d="M150 90 L290 90" stroke="${TINTE}" stroke-width="5" stroke-dasharray="4 6"/>`;
  return rahmen(300, 130, z);
}

/** Übersicht der acht Neumen der Quadratnotation mit Namen (auf vier Linien, ohne Schlüssel). */
export function neumenUebersicht(): string {
  const oben = 22;
  const abstand = 12;
  const y = (platz: number, zeile: number): number => zeile * 110 + oben + 3 * abstand - (platz * abstand) / 2;
  const hals = (x: number, y1: number, y2: number): string =>
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${TINTE}" stroke-width="1.6"/>`;
  const raute = (x: number, yy: number): string =>
    `<polygon points="${x},${yy - 6} ${x + 6},${yy} ${x},${yy + 6} ${x - 6},${yy}" fill="${TINTE}"/>`;
  let z = "";
  for (const zeile of [0, 1]) for (let i = 0; i < 4; i++) z += linie(10, 330, zeile * 110 + oben + i * abstand);
  const name = (x: number, zeile: number, t: string): string =>
    `<text x="${x}" y="${zeile * 110 + 88}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="${TINTE}">${t}</text>`;
  // Zeile 0: Punctum, Virga, Pes, Clivis
  z += quadrat(45, y(2, 0)) + name(45, 0, "Punctum");
  z += quadrat(125, y(2, 0)) + hals(129.5, y(2, 0), y(2, 0) + 22) + name(125, 0, "Virga");
  z += quadrat(205, y(1, 0)) + quadrat(205, y(4, 0)) + hals(209.5, y(1, 0), y(4, 0)) + name(205, 0, "Pes");
  z +=
    hals(280.5, y(4, 0), y(4, 0) + 22) +
    quadrat(285, y(4, 0)) +
    quadrat(294, y(2, 0)) +
    hals(289.5, y(4, 0), y(2, 0)) +
    name(290, 0, "Clivis");
  // Zeile 1: Torculus, Porrectus, Climacus, Scandicus
  z +=
    quadrat(36, y(1, 1)) +
    quadrat(45, y(3, 1)) +
    quadrat(54, y(1, 1)) +
    hals(40.5, y(1, 1), y(3, 1)) +
    hals(49.5, y(3, 1), y(1, 1)) +
    name(45, 1, "Torculus");
  z +=
    hals(110.5, y(4, 1), y(4, 1) + 22) +
    `<polygon points="110.5,${y(4, 1) - 5} 132,${y(1, 1) - 5} 132,${y(1, 1) + 5} 110.5,${y(4, 1) + 5}" fill="${TINTE}"/>` +
    quadrat(136, y(3, 1)) +
    hals(140.5, y(1, 1), y(3, 1)) +
    name(125, 1, "Porrectus");
  z +=
    quadrat(190, y(4, 1)) +
    hals(194.5, y(4, 1), y(4, 1) + 22) +
    raute(206, y(3, 1)) +
    raute(219, y(2, 1)) +
    name(205, 1, "Climacus");
  z +=
    quadrat(270, y(1, 1)) +
    quadrat(285, y(2, 1)) +
    quadrat(300, y(3, 1)) +
    hals(304.5, y(3, 1), y(3, 1) + 22) +
    name(285, 1, "Scandicus");
  return rahmen(340, 250, z);
}

/** Die Barform als Schema: Stollen (A), Gegenstollen (A) = Aufgesang, Abgesang (B), mit Reimen. */
export function barform(): string {
  const kasten = (x: number, b: number, titel: string, buchstabe: string, reim: string): string =>
    `<rect x="${x}" y="40" width="${b}" height="56" rx="6" fill="#ffffff" stroke="${TINTE}" stroke-width="1.6"/>` +
    `<text x="${x + b / 2}" y="64" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="${TINTE}">${titel}</text>` +
    `<text x="${x + b / 2}" y="86" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="18" fill="${TINTE}">${buchstabe}</text>` +
    `<text x="${x + b / 2}" y="118" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="${TINTE}">Reim ${reim}</text>`;
  const z =
    `<path d="M14 30 V20 H222 V30" fill="none" stroke="${TINTE}" stroke-width="1.4"/>` +
    `<text x="118" y="14" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="${TINTE}">Aufgesang</text>` +
    kasten(14, 100, "Stollen", "A", "a b") +
    kasten(122, 100, "Gegenstollen", "A", "a b") +
    kasten(230, 150, "Abgesang", "B", "c c c");
  return rahmen(394, 170, z);
}

/** Ein Weltbild als Schema: ein Körper in der Mitte, die anderen auf Kreisbahnen darum. */
export function weltbild(mitte: string, bahnen: string[]): string {
  const cx = 160;
  const cy = 150;
  let z = "";
  bahnen.forEach((name, i) => {
    const r = 42 + i * 26;
    const winkel = (-40 + i * 47) * (Math.PI / 180);
    const x = cx + r * Math.cos(winkel);
    const y = cy + r * Math.sin(winkel);
    z +=
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${TINTE}" stroke-width="1" stroke-dasharray="3 4"/>` +
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${TINTE}"/>` +
      `<text x="${(x + 10).toFixed(1)}" y="${(y - 9).toFixed(1)}" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="${TINTE}">${name}</text>`;
  });
  z +=
    `<circle cx="${cx}" cy="${cy}" r="18" fill="${mitte === "Sonne" ? "#f2c94c" : "#8fbce6"}" stroke="${TINTE}" stroke-width="1.6"/>` +
    `<text x="${cx}" y="${cy + 40}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="15" fill="${TINTE}">${mitte}</text>`;
  return rahmen(320, 330, z);
}

/** Aufbau eines Analysetextes: drei Kästen untereinander mit Stichworten. */
export function analysetext(): string {
  const teile: [string, string[]][] = [
    [
      "Einleitung",
      ["Komponist, Titel, Entstehung", "Gattung, Besetzung, Tonart", "bei Textvorlage: Autor, Sprache, Inhalt"],
    ],
    ["Hauptteil", ["Analysefragen beantworten", "Beobachtung + Deutung", "Taktangaben als Beleg"]],
    ["Schluss", ["wichtigste Ergebnisse", "kurz zusammengefasst"]],
  ];
  let y = 14;
  let z = "";
  for (const [titel, punkte] of teile) {
    const h = 34 + punkte.length * 22;
    z +=
      `<rect x="14" y="${y}" width="332" height="${h}" rx="6" fill="#ffffff" stroke="${TINTE}" stroke-width="1.6"/>` +
      `<text x="28" y="${y + 24}" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="16" fill="${TINTE}">${titel}</text>` +
      punkte
        .map(
          (t, i) =>
            `<text x="40" y="${y + 48 + i * 22}" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="${TINTE}">• ${esc(t)}</text>`,
        )
        .join("");
    y += h + 14;
  }
  return rahmen(360, y + 40, z);
}

const ziel = new URL("../src/images/", import.meta.url);
writeFileSync(new URL("analysetext-aufbau.svg", ziel), analysetext());
writeFileSync(
  new URL("weltbild-geozentrisch.svg", ziel),
  weltbild("Erde", ["Mond", "Merkur", "Venus", "Sonne", "Mars"]),
);
writeFileSync(new URL("weltbild-heliozentrisch.svg", ziel), weltbild("Sonne", ["Merkur", "Venus", "Erde", "Mars"]));
writeFileSync(new URL("barform-schema.svg", ziel), barform());
writeFileSync(new URL("notation-neumen.svg", ziel), notationNeumen());
writeFileSync(new URL("notation-linien.svg", ziel), notationLinien());
writeFileSync(new URL("notation-quadrat.svg", ziel), notationQuadrat());
writeFileSync(new URL("notation-mensural.svg", ziel), notationMensural());
writeFileSync(new URL("notation-grafisch.svg", ziel), notationGrafisch());
writeFileSync(new URL("neumen-uebersicht.svg", ziel), neumenUebersicht());
for (const bild of BILDER) writeFileSync(new URL(bild.datei, ziel), zeichne(bild));
writeFileSync(new URL("klaviatur-c-dur.svg", ziel), klaviatur());
console.log(`${BILDER.length + 1} Bilder geschrieben.`);
