// Schreibt src/data/kirchentonleitern.yaml und src/data/kirchentonarten.yaml (Klaviatur).
// kirchentonleitern.yaml: jede Kirchentonleiter (Stufe I–VI) jeder Dur-Tonart bis fünf Vorzeichen,
// mit allem, was die erzeugte Übung „Kirchentonart bestimmen“ in Aufgabe, Fehlern und Lösungsschritten braucht.
// Aufruf: node scripts/kirchentonleitern.ts
import { writeFileSync } from "node:fs";
import { DURTONARTEN, MODI, durtonleiter, gross, tonname, vorzeichenText } from "../src/components/Tonarten.ts";

const zeilen: string[] = [
  "# Erzeugt von scripts/kirchentonleitern.ts – nicht von Hand ändern.",
  "# finalis: Anfangs- und Schlusston; dur: Dur-Tonart der Vorzeichen; stufe: Stufe der Finalis in dieser Dur-Tonart;",
  "# name: Kirchentonart; oben/unten: Name der Nachbarstufe (typischer Fehler: verzählt).",
];
for (const { grundton, vorzeichen } of DURTONARTEN) {
  const leiter = durtonleiter(grundton, vorzeichen);
  const dur = `${gross(tonname(grundton))}-Dur`;
  for (const modus of MODI) {
    const finalis = gross(tonname(leiter[modus.stufe - 1] ?? grundton));
    const oben = MODI[modus.stufe % 6]?.name ?? "";
    const unten = MODI[(modus.stufe + 4) % 6]?.name ?? "";
    zeilen.push(
      `- { finalis: ${finalis}, vorzeichen: "${vorzeichenText(vorzeichen)}", dur: ${dur}, stufe: ${modus.stufe}, name: ${modus.name}, oben: ${oben}, unten: ${unten} }`,
    );
  }
}
writeFileSync(new URL("../src/data/kirchentonleitern.yaml", import.meta.url), zeilen.join("\n") + "\n");

// Die sechs Kirchentonleitern als Stufen der C-Dur-Tonleiter, für die Klaviatur
const modi = [
  "# Erzeugt von scripts/kirchentonleitern.ts – nicht von Hand ändern.",
  "# Die sechs Kirchentonleitern als Stufen I–VI der C-Dur-Tonleiter (Ionisch und Äolisch nach Glarean 1547).",
  "# halbton1/halbton2: Nach diesem Ton der Leiter (1–8) folgt ein Halbtonschritt.",
  ...MODI.map(
    (m) =>
      `- { roemisch: ${m.roemisch}, name: ${m.name}, grundton: ${"cdefga"[m.stufe - 1]}, halbton1: ${m.halbtoene[0]}, halbton2: ${m.halbtoene[1]} }`,
  ),
];
writeFileSync(new URL("../src/data/kirchentonarten.yaml", import.meta.url), modi.join("\n") + "\n");
console.log(`${zeilen.length - 3} Kirchentonleitern geschrieben.`);
