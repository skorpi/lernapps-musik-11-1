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

1. **Begriff zuordnen** – `matching`, 4–6 Paare Begriff ↔ Merkmal.
2. **Merkmal wählen** – `single-choice`/`multiple-choice`; falsche Optionen = echte Merkmale anderer Gattungen, jede `info` sagt, wozu sie gehört.
3. **Stimmt das?** – `true-false`, Begründung in `explanation`.
4. **Zeitlich ordnen** – `timeline` mit `data:` + `generated` (`pick: 3, distinct: true`, `compare: order`, Fehler = umgekehrt). Daten: `notation.yaml`, `mehrstimmigkeit.yaml`.
5. **Teile ordnen** – `ordering` nur bei fester Reihenfolge (Messe, Psalmodie, Barform, Analysetext).
6. **Am Notenbild erkennen** – `single-choice` mit `material` = `figure` (eigenes SVG, zeigt nur das Gegebene).
7. **Zählen am Notenbild** – `number` (ganzzahlig) mit `mistakes`.
8. **Kirchentonart bestimmen (erzeugt)** – `generated`, `pick: 1` aus `kirchentonleitern.yaml`, Antwort `choice` aus den sechs Namen, `mistakes` Nachbarstufen, `steps` mit Feldern des Datensatzes.
9. **Kirchentonleiter am Notenbild** – Komponente `Kirchentonleiter` (`modus: bestimmen | schreiben`).
10. **Neumen lesen** – Komponente `NeumenLesen` + `matching` Neume ↔ Name.
11. **Quelle deuten** – `quote` (gemeinfreies Original) oder als eigene Umschreibung gekennzeichneter Text + `single-choice`.
12. **Bessere Formulierung wählen** – `single-choice` aus vier Sätzen, `info` nennt den Fehler.
13. **Eigene Einleitung** – `open-task` (nur `einleitung-schreiben`).

Beispiel (Musterseite): `src/choral/syllabisch-melismatisch.yaml`.

## Figures

- Notenbilder: eigene SVG in `src/images/`, mit Skript gezeichnet; `source: eigene Zeichnung`, `licence: CC-BY-4.0`.
  Choralnoten als schwarze Notenköpfe ohne Hals (wie in Schulbüchern für Choral in heutiger Notation), Violinschlüssel,
  Silben darunter. Farbe nur `currentColor`, damit Dunkelmodus funktioniert. Breite ≤ 640, lesbar bei 360 px.
- Melodien nur gemeinfrei (mittelalterlich), neu gesetzt; nie Scans aus dem Material.
- Jede Abbildung: `alt` sagt, was zu sehen ist (nie die Lösung einer Aufgabe), `caption` sagt, worauf man achten soll.
- Bilder von Instrumenten/Handschriften: nur gemeinfrei von Wikimedia Commons, Quelle (URL) und `licence: gemeinfrei`
  geprüft; sonst Tabelle.

## Sources

- Material der Erstellerin: nur Richtschnur, lokal, nie committen, nichts wörtlich.
- Deutsche Wikipedia (CC BY-SA 4.0, nur Fakten, keine Sätze), geöffnet 2026-11-28: Gregorianischer Choral, Psalmodie,
  Neume, Quadratnotation, Kirchentonart, Heterophonie, Bordun, Spielmann, Carmina Burana, Minnesang, Barform, Organum,
  Anthropozentrismus, Theozentrismus, Dies irae.
- Nicht geprüft: Kanzone (Literatur), Musik des Mittelalters, Notre-Dame-Schule, Mensuralnotation (HTTP 429).
- Videos: jede YouTube-ID über oEmbed geprüft (Titel und Kanal wie dort).
- Draußen: Notre-Dame-Schule, Dies-Irae-Vertonungen des 19. Jh., Kursarrangements, authentisch/plagal.

## Adding a chapter or round

1. Kompetenzen als „Ich kann …“ in die Liste oben (neues Kapitel, ids = Dateinamen).
2. Ordner `src/<kapitel>/` mit `chapter.yaml` (Titel, Seitenreihenfolge, `selfAssessment`) und einer Datei pro Seite.
3. Jede Seite nach „Content structure“; Übungen aus „Exercise patterns“; Fakten für Zeitleiste/`generated` in `src/data/`.
4. Notenbilder als SVG nach „Figures“.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (nur Übungen, die ohne ihre Seite verständlich sind; erzeugte Übungen und Komponenten bevorzugt).
6. `npx --no -- lernapps check`, Screenshots ansehen, dann committen; diese Datei im selben Commit anpassen.

## Rules learned from mistakes

None yet.
