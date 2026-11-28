---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Musik des Mittelalters“ (`musik-mittelalter`): geistliche und weltliche Musik des Mittelalters, Übergang zur
Renaissance, Einleitung eines Analysetextes. Format 2, `strand: none` (nicht auf der Lernkarte), Sprache `[de]`.

## Curriculum

- Gymnasium Rheinland-Pfalz, Jahrgangsstufe 11, 1. Halbjahr, Grundkurs Musik. Zweck: Vorbereitung auf eine Kursarbeit.
- Orientierung: eine Themenübersicht der Kursarbeit und Arbeitsblätter der Erstellerin (bleiben lokal in `material/`,
  gitignored, nie committen, nie zitieren). Lehrplan Musik RLP Oberstufe: nicht geöffnet, nicht geprüft.
- Themen der Übersicht in der App: Nr. 3 (geistliche Musik des MA), Nr. 4 (weltliche Musik des MA), Nr. 5 (Welt- und
  Menschenbild, Übergang zur Renaissance), Nr. 2 (Analysetext, vor allem Einleitung). Nr. 1 (Grundwissen
  Musiktheorie) nur als Wiederholungsseite mit Link zur App musik-tonhoehe-harmonik; vielleicht später eine eigene App.
- Lernkarte Musik (`https://lernapps.net/apps/map/musik.json`): reicht bis 9-10 und hat kein Mittelalter → `strand: none`.
  Nur die Wiederholungsseite nennt Kompetenzen der Karte (`recap`).
- Wo Material und Quellen abweichen, sagt die App es so:
  - Gregor I.: Der Choral ist nach ihm benannt; dass er die Gesänge selbst gesammelt hat, ist Überlieferung (Legende).
  - Ionisch und Äolisch: 1547 von Glarean als eigene Modi beschrieben; die App nutzt trotzdem die sechs Stufen wie das
    Material.
  - „Hohe/niedere Minne“: Begriffe der späteren Forschung, in der App wie im Material benutzt, mit Hinweis.
  - Orffs Carmina Burana: komponiert 1935/36, uraufgeführt 1937.

## Competencies

Eigene Kompetenzen (keine Karten-ids). Seite = Datei `src/<kapitel>/<id>.yaml`.

**`grundlagen`**
- `das-brauchst-du` (Wiederholung, `recap: [musik/tonleiter-ganzton-halbton, musik/dur-tonleiter-bauen, musik/tonart-vorzeichen]`)

**`choral` – Geistliche Musik: der Gregorianische Choral**
1. `choral-merkmale`: Ich kann Merkmale des Gregorianischen Chorals nennen und seine Herkunft erklären.
2. `syllabisch-melismatisch`: Ich kann syllabische und melismatische Gesänge am Notenbild unterscheiden und ihrer Funktion zuordnen.
3. `messe-ordinarium-proprium`: Ich kann die Gesänge der Messe dem Ordinarium oder dem Proprium zuordnen und ordnen.
4. `psalmodie`: Ich kann die Teile einer Psalmodie am Notenbild benennen und ordnen.

**`notation`**
5. `notation-entwicklung`: Ich kann Notationsarten erkennen, benennen und zeitlich ordnen.
6. `quadratnotation-lesen`: Ich kann die wichtigsten Neumen der Quadratnotation benennen und in heutige Tonhöhen übertragen.

**`kirchentonarten`**
7. `kirchentonarten-stufen`: Ich kann die sechs Kirchentonleitern den Stufen I–VI einer Dur-Tonleiter zuordnen.
8. `kirchentonart-bestimmen`: Ich kann eine gegebene Kirchentonleiter bestimmen.
9. `kirchentonart-schreiben`: Ich kann eine geforderte Kirchentonleiter mit den richtigen Vorzeichen schreiben.
10. `choral-tonart-vermuten`: Ich kann an Finalis und Vorzeichen begründet vermuten, in welcher Kirchentonart ein Choral steht.

**`weltliche-musik`**
11. `auffuehrungspraxis`: Ich kann Bordun, Ostinato, umspielte Melodie/Heterophonie und Improvisation erkennen und benennen.
12. `instrumente-ma`: Ich kann mittelalterliche Instrumente nach Gruppen ordnen und Merkmale der Instrumentalmusik nennen.
13. `spielleute`: Ich kann Leben, Aufgaben und gesellschaftliche Stellung der Spielleute beschreiben.
14. `vaganten-carmina-burana`: Ich kann Vaganten von anderen Spielleuten unterscheiden und die Carmina Burana einordnen.
15. `minnesang`: Ich kann Troubadours, Trouvères und Minnesänger einordnen und hohe und niedere Minne unterscheiden.
16. `minne-topoi`: Ich kann Liedarten der Minne an ihrem Inhalt erkennen.
17. `barform`: Ich kann Kanzonenstrophe und Barform (Stollen, Gegenstollen, Abgesang; A A B) erkennen.
18. `mehrstimmigkeit`: Ich kann Arten des Organums am Notenbild erkennen, ihre Merkmale benennen und zeitlich ordnen.

**`renaissance`**
19. `weltbild-wandel`: Ich kann den Wandel vom geozentrischen zum heliozentrischen Weltbild beschreiben.
20. `menschenbild-wandel`: Ich kann Aussagen dem Theozentrismus oder dem Anthropozentrismus zuordnen und den Unterschied erklären.

**`analysetext`**
21. `fachsprache`: Ich kann Beobachtungen zu Melodik, Rhythmik, Harmonik, Dynamik, Tempo, Form und Besetzung fachlich korrekt formulieren.
22. `analysetext-aufbau`: Ich kann die Teile eines Analysetextes und ihre Inhalte zuordnen.
23. `einleitung-schreiben`: Ich kann die nötigen Angaben einer Einleitung auswählen und eine gelungene von einer schwachen unterscheiden.

Übungs-ids: `<seiten-id>-<kurzname>`, z. B. `syllabisch-melismatisch-zaehlen`.

## Content structure

- Jede Inhaltsseite: Titel; erster Text (1–2 Sätze) sagt, was man danach kann und woran die Seite anknüpft. Dann
  Abschnitte mit festen ids, Titel passend zur Seite:
  1. `einstieg`: kleine Aufgabe vor der Erklärung (meist mit Notenbild), mit Begründung in der Rückmeldung.
  2. `erklaerung`: kurz (Erklärtext gesamt höchstens ca. 250 Wörter), mit Abbildung, Tabelle oder Zeitleiste; Fachbegriffe
     als `definition`; ein `note` mit Titel „Merke“ für die häufigste Verwechslung.
  3. `beispiel` (nur wo ein Vorgehen gezeigt wird: Kirchentonarten, Quadratnotation, Barform, Einleitung): ein `example`.
  4. `uebung`: mindestens 4 Übungen, leicht → schwer (erkennen → anwenden → neue Situation); höchstens die Hälfte reine
     Auswahlfragen; nicht alle von einer Art.
  5. `hoeren` (optional): Hörauftrag als `text`, dann `video` (YouTube hinter zwei Klicks). Keine Aufgabe hängt daran.
- Letzter Text der Seite: was als Nächstes kommt.
- Kein Erzählrahmen (Jgst. 11): Die Seiten tragen sich über echte Stücke (Psalmton, Dies irae, Alleluia,
  Palästinalied, Carmina Burana).
- Jedes Kapitel außer `grundlagen` hat eine Selbsteinschätzung (`selfAssessment` in `chapter.yaml`).

## Terminology

- Anrede: **du** (von der Erstellerin bestätigt). Sachlich, nicht kindlich (Oberstufe).
- Begriffe (immer so): Gregorianischer Choral; Kirchentonarten / Kirchentonleiter; Ionisch, Dorisch, Phrygisch, Lydisch,
  Mixolydisch, Äolisch (Stufe I–VI); Finalis; syllabisch, melismatisch; Ordinarium, Proprium; Psalmodie mit Initium,
  Rezitationston, Mediatio, Terminatio, Finalis; Neumen; Quadratnotation; Punctum, Virga, Pes, Clivis, Torculus,
  Porrectus, Climacus, Scandicus; Spielleute; Vaganten; Carmina Burana; Minnesang, Minnesänger, Troubadours, Trouvères;
  hohe Minne, niedere Minne; Kanzonenstrophe, Barform, Stollen, Gegenstollen, Aufgesang, Abgesang; Organum,
  Vox principalis, Vox organalis, Parallelorganum, freies Organum, melismatisches Organum; Bordun, Ostinato,
  Heterophonie, Improvisation; Theozentrismus, Anthropozentrismus; geozentrisch, heliozentrisch.
- Nicht verwenden (nicht im Unterricht): authentisch/plagal, Hypo-Modi, Repercussa, Lokrisch, „Modus“ als Hauptbegriff.
- Tonnamen deutsch: H und B; Oktavlagen mit Strich: c', g''.
- Methode Kirchentonart bestimmen wie im Unterricht: „Vorname“ = Finalis, „Nachname“ = Stufe in der Dur-Tonart der Vorzeichen.

## Exercise patterns

1. **Begriff zuordnen** – `matching`, 3–5 Paare Begriff ↔ Merkmal, oft mit einem `distractors`-Eintrag, damit das
   letzte Paar nicht durch Ausschluss gelöst wird. Beispiel: `src/weltliche-musik/auffuehrungspraxis.yaml`,
   `auffuehrungspraxis-stimmen`.
2. **Merkmal wählen** – `single-choice`/`multiple-choice`; falsche Optionen = echte Merkmale anderer Gattungen oder
   Epochen, jede `info` sagt, wozu sie gehört. Höchstens die Hälfte der Übungen einer Seite.
3. **Stimmt das?** – `true-false`, Begründung in `explanation`, oft mit `links` auf den Wikipedia-Artikel.
4. **Zeitlich ordnen** – `timeline` (mit `data:` oder `events:`) und eine Ordnungsaufgabe. Erzeugt (`generated` mit drei
   einzeln gezogenen Datensätzen `a`, `b`, `c` und `where: ["a.date < b.date", "b.date < c.date"]`, Antwort
   `[a.title, b.title, c.title]`, `compare: order`, Fehler = umgekehrt) nur bei mindestens sechs Datensätzen
   (`notation.yaml`, `messe.yaml` mit `position`); bei drei Datensätzen (`mehrstimmigkeit.yaml`) ein festes `ordering`.
5. **Teile ordnen** – `ordering` nur bei fester Reihenfolge (Messe, Psalmodie, Barform, Analysetext, Arbeitsschritte).
6. **Am Notenbild erkennen** – `single-choice` mit `material` = `figure` (eigenes SVG, zeigt nur das Gegebene).
   Beispiel: `syllabisch-melismatisch-kyrie`, `mehrstimmigkeit-erkennen`.
7. **Zählen am Notenbild** – `number` (ganzzahlig, `tolerance: 0`) mit `mistakes` und `hint`. Beispiel:
   `syllabisch-melismatisch-zaehlen-b`, `psalmodie-zaehlen`.
8. **Kirchentonart bestimmen (erzeugt)** – `generated`, `r: { pick: 1, from: { data: kirchentonleitern } }`, Antwort
   `r.name` mit `compare: { choice: [die sechs Namen] }`, `mistakes` `r.oben`/`r.unten` (verzählt), `steps` mit
   `{{r.vorzeichen}}`, `{{r.dur}}`, `{{r.stufe}}`. Gleiche Daten für „Welche Dur-Tonart liefert die Vorzeichen?“
   (`kirchentonart-schreiben-dur-finden`, Antwort `r.dur`).
9. **Kirchentonleiter am Notenbild** – Komponente `Kirchentonleiter`, Prop `modus: bestimmen` (Grundton und Name wählen,
   `choral-tonart-vermuten-leiter`) oder `schreiben` (Vorzeichen pro Note antippen, `kirchentonart-schreiben-leiter`).
   Drei Fehlermeldungen in `mistakes`, Reihenfolge wie `about.mistakes` in `src/components/Kirchentonleiter.ts`.
10. **Neumen lesen** – Komponente `NeumenLesen` (`quadratnotation-lesen-neume`) + `matching` Neume ↔ Tonfolge.
11. **Quelle deuten** – nur gemeinfreie Originale mit geprüftem Wortlaut als `quote`; sonst eine als „umschrieben
    nach …“ gekennzeichnete eigene Umschreibung im `text` (Augustinus, Pico, Adalbero). + `single-choice`.
12. **Bessere Formulierung wählen** – `single-choice` aus drei Sätzen zur selben Beobachtung, `info` nennt den Fehler.
13. **Eigene Antwort** – `open-task` mit 3–5 Punkten (Quelle: Abschnitt der App) und Musterlösung:
    `menschenbild-wandel-erklaeren`, `einleitung-schreiben-eigene`.

Komponenten (`src/components/`):
- `Klaviatur.vue` – Anzeige, keine Übung: Stufe I–VI wählen, die acht weißen Tasten und die Halbtöne (½) werden markiert.
  Props aus `src/data/kirchentonarten.yaml`. Test prüft die Halbtonlagen in `Tonarten.ts`.
- `Kirchentonleiter.vue/.ts` – Übung (siehe Muster 9). Dur-Tonarten bis fünf Vorzeichen; Violinschlüssel, Finalis
  zwischen c' und h'. Kann keine Notenköpfe setzen und keine anderen Schlüssel.
- `NeumenLesen.vue/.ts` – Übung: vier Linien, C-Schlüssel (2.–4. Linie) oder F-Schlüssel (3./4. Linie), eine der acht
  Neumen, Töne zwischen einem Platz unter der 1. und über der 4. Linie; Antwort: Tonnamen ohne Oktave. Aufgaben 1–8
  zeigen jede Neume einmal.
- `Tonarten.ts` – gemeinsame Theorie (Dur-Tonarten, Tonnamen, Modi), genutzt von `Kirchentonleiter.ts` und dem Skript.

Beispiel (Musterseite): `src/choral/syllabisch-melismatisch.yaml`.

## Figures

- Alle Notenbilder und Schemata zeichnet `scripts/notenbilder.ts` (Aufruf `node scripts/notenbilder.ts`), Liste
  `BILDER` und Funktionen für Klaviatur, Notationsarten, Neumen-Übersicht, Barform, Weltbilder, Analysetext.
  `source: eigene Zeichnung`, `licence: CC-BY-4.0`.
- Stil: heller Papierhintergrund (`#fffdf7`), schwarze Tinte, weil Bilder als `<img>` eingebunden werden und dem
  Dunkelmodus nicht folgen. Anzeigegröße 1,5 × Zeichenkoordinaten. Unten ein freier Rand von gut 40 Einheiten: Dort legt
  die Seite das Lizenz-Schildchen über das Bild. Liedtext 18 px, Abstand der Töne mindestens 30 (bei langen Silben
  `schritt` erhöhen), lange Verse mit `umbruch` auf zwei Zeilen.
- Choralnoten: schwarze Notenköpfe ohne Hals; ein Strich nach einer Silbe heißt „weitersingen“ (wird auf der
  Musterseite erklärt). Zwei Stimmen: `gleichzeitig: true`; ausgehaltener Ton: `halten`; Bausteine: `klammern`;
  Marker-Lage für `labelled-figure`: `marken` (Skript gibt Prozentwerte aus).
- Melodien: echte nur, wenn gemeinfrei und sicher (Anfang des Dies irae); sonst „Melodie für diese App geschrieben“ in
  der `caption`. Notationsarten sind schematisch gezeichnet, keine Handschriften.
- Keine Fotos oder Scans; Instrumente als Tabelle (keine geprüften gemeinfreien Bilder eingebunden).
- Jede Abbildung: `alt` sagt, was zu sehen ist (nie die Lösung einer Aufgabe), `caption` sagt, worauf man achten soll.

## Sources

- Material der Erstellerin: nur Richtschnur, lokal in `material/` (gitignored), nie committen, nichts wörtlich.
  Daraus u. a.: Methode „Vorname/Nachname“, sechs Kirchentonleitern nach Stufen, Ecce gratum in F-Dur, Merkmale der
  Instrumentalmusik, Liedarten der Minne.
- Deutsche Wikipedia (CC BY-SA 4.0, nur Fakten, keine Sätze), geöffnet 2026-11-28: Gregorianischer Choral, Psalmodie,
  Neume, Quadratnotation, Mensuralnotation, Kirchentonart, Heterophonie, Bordun, Spielmann, Carmina Burana, Minnesang,
  Barform, Organum, Anthropozentrismus, Theozentrismus, Dies irae, Palästinalied (Strophentext dort nicht als Fließtext;
  deshalb nur die Reimwörter).
- Nicht geprüft: Kanzone (Literatur), Musik des Mittelalters; Kopernikus 1543 und Pico 1486 (Allgemeinwissen, keine
  Quelle geöffnet); „heutige Notation ab dem 17. Jahrhundert“ (abgeleitet aus dem Ende der Mensuralnotation um 1600).
- Videos (YouTube, nach zwei Klicks; jede ID über oEmbed geprüft, Titel und Kanal wie dort): `0LUSgVbAnG0` (Dies irae),
  `-mC3WQrPkX4` (Alleluia Dies sanctificatus), `ohvLdK_lPFI` (Psalmtöne), `_0tpwzFdum4` (Bache, bene venies),
  `Dfz89UVbLAA` (Orff, In taberna), `MO_Y0o3cWkE` (Palästinalied), `kGnCQKRwMfc` (Rex caeli, Parallelorganum).
- Draußen: Notre-Dame-Schule, Dies-Irae-Vertonungen des 19. Jh., Kursarrangements, authentisch/plagal.

## Data files

- `messe.yaml` – zehn Gesänge der Messe (`name`, `teil`, `position`), für die erzeugte Ordnungsaufgabe.
- `notation.yaml` – sechs Notationsarten (`date`, `label`, `title`, `text`), Zeitleiste und erzeugte Ordnungsaufgabe.
- `mehrstimmigkeit.yaml` – drei Arten des Organums, nur Zeitleiste.
- `kirchentonarten.yaml` und `kirchentonleitern.yaml` – erzeugt von `scripts/kirchentonleitern.ts` (nicht von Hand
  ändern): die sechs Modi für die Klaviatur; 66 Kirchentonleitern (elf Dur-Tonarten bis fünf Vorzeichen × sechs Stufen)
  mit `finalis`, `vorzeichen`, `dur`, `stufe`, `name`, `oben`, `unten`.

## Adding a chapter or round

1. Kompetenzen als „Ich kann …“ in die Liste oben (neues Kapitel, ids = Dateinamen).
2. Ordner `src/<kapitel>/` mit `chapter.yaml` (Titel, Seitenreihenfolge, `selfAssessment`) und einer Datei pro Seite.
3. Jede Seite nach „Content structure“; Übungen aus „Exercise patterns“; Fakten für Zeitleiste/`generated` in `src/data/`.
4. Notenbilder als SVG nach „Figures“.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (nur Übungen, die ohne ihre Seite verständlich sind; erzeugte Übungen und Komponenten bevorzugt).
6. `npx --no -- lernapps check`, Screenshots ansehen, dann committen; diese Datei im selben Commit anpassen.

## Rules learned from mistakes

- Das Lizenz-Schildchen der Seite verdeckt die rechte untere Ecke eines Bildes: unten Rand lassen (Lerner-Check der Musterseite).
- Jedes Zeichen im Notenbild erklären, das Lernende brauchen (der Melisma-Strich war unerklärt).
- Rückmeldungen zu einer Aufgabe dürfen sich nicht widersprechen; jede Meldung sagt dieselbe Zählregel.
- Eine Aufgabe nennt nicht den halben Weg zur Lösung („acht Silben … wie viele Töne?“).
- Fragen der Selbsteinschätzung beziehen sich nie auf eine vorige Aufgabe („Und dieses Sanctus?“).
- Ein Zitat nur mit geprüftem Wortlaut; sonst Umschreibung oder nur einzelne belegte Wörter (Palästinalied).
- `generated` mit nur drei Datensätzen und strenger `where`-Bedingung baut nicht: festes `ordering` nehmen.
- Nach `lernapps create` oder `lernapps update` prüfen, ob `.gitignore` noch `material/` enthält: `create` hatte die Datei überschrieben.
- Lange Wörter in Tabellenköpfen und Zeilenköpfen (Anthropozentrismus, Streichinstrumente) mit weichem Trennstrich (U+00AD) schreiben, Tabellen höchstens zwei Spalten mit langem Text: sonst zu breit bei 360 px (Durchsicht vor dem Commit).
