---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Plan: musik-mittelalter, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-28. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

## Key decisions

- Archetyp `explainer`: Die Themen der Kursarbeit brauchen Erklärungen, Notenbilder, Zeitleisten und Zitate, bevor die Lernenden üben. Der `explainer` bietet genau das, mit Übungen auf jeder Seite und eigenen Komponenten für Notenbild und Klaviatur. Ein `quiz` hätte keine erklärenden Seiten, und ein `interactive` (Spiel oder Trainer) passt nicht zu dieser Menge an Wissensstoff.

- `scope` ja: Die App hat eine offene Aufgabe (`open-task` auf `einleitung-schreiben`) und folgt dem Material der Erstellerin; jede Seite bekommt einen `scope` in eigenen Worten, `src/app.yaml` nennt, was nicht dazugehört.
- Musterseite `choral/syllabisch-melismatisch` (guess): typische Seite mit Notenbildern und gemischten Übungen, ohne Komponente.

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

### Lernkarte Musik (lernapps.net/apps/map/musik.json)

- Die Karte beruht auf dem Kerncurriculum Hessen Sek I und reicht nur bis zur Stufe 9-10. Eine Stufe für die Oberstufe (Jgst. 11) gibt es nicht.
- Die Inhalte bringt die Erstellerin selbst mit: die Themenübersicht der Kursarbeit und die Arbeitsblätter in `material/`. Deshalb wird kein Auftrag aus der Karte geschrieben.
- Teil 1 der Übersicht (Grundwissen Musiktheorie) wiederholt Kompetenzen der Karte:
  - `parameter-nennen` (Musikalische Parameter)
  - `notensystem`, `noten-benennen`, `bassschluessel` (Notenlesen in verschiedenen Schlüsseln; Alt- und Tenorschlüssel stehen nicht auf der Karte)
  - `intervall-benennen`, `intervall-qualitaet` (Intervalle; übermäßig und vermindert stehen nicht auf der Karte)
  - `dur-tonleiter-bauen`, `moll-aufbau`, `moll-varianten`, `tonart-vorzeichen` (Tonleitern Dur und Moll)
  - Die App `musik-tonhoehe-harmonik` auf lernapps.net übt davon bereits Notennamen, Bassschlüssel, Intervalle und Dreiklänge.
- Teile 3 bis 5 (geistliche und weltliche Musik des Mittelalters, Renaissance) berühren die Karte nur am Rand: `imitation-polyphonie` (Mehrstimmigkeit), `musik-und-umfeld` und `soziale-bedingungen` (Spielleute, Minnesang, Gottesdienst), `musik-zeitepoche` (Epoche zuordnen). Gregorianischer Choral, Kirchentonarten, Notationsgeschichte, Minnesang, Barform, Organum und das Welt- und Menschenbild der Renaissance fehlen auf der Karte. Sie kommen aus dem Material der Erstellerin.
- Teil 2 (Analysetext, Einleitung) steht ebenfalls nicht auf der Karte.

### Wie die Lernenden üben (Übungsmuster)

Für Musik gibt es keine eigene Vorlage mit Übungsmustern. Als Grundlage dienen die allgemeinen Muster und die Vorlage für Geschichte (Quellen, Chronologie).

- **Fachbegriffe und Merkmale** (Parameter, Gregorianischer Choral, syllabisch/melismatisch, Spielleute, Vaganten, Minne-Topoi, Aufführungspraxis, Carmina Burana): Zuordnen (matching), Auswahl aus gleichartigen Begriffen (single-/multiple-choice), Richtig/Falsch mit Begründung im Feedback.
- **Notenlesen in verschiedenen Schlüsseln, Intervalle, Dur und Moll**: Notenbild als gezeichnete Abbildung, die Lernenden benennen den Ton, das Intervall oder die Tonleiter. Möglichst als erzeugte Aufgaben mit neuen Tönen bei jedem Durchgang und typischen Fehlern, etwa falsch gezählten Halbtonschritten oder vertauschtem Schlüssel. Wo kein vorhandener Block das Notenbild zeichnen kann, kommt eine eigene Komponente (Notenzeile mit Klaviatur).
- **Kirchentonarten bestimmen**: Eine Melodie oder Tonleiter wird gezeigt, die Lernenden bestimmen Finalis, Ambitus und Modus und wählen den Namen. **Selber schreiben**: Die Lernenden bauen die Tonleiter Ton für Ton, zum Beispiel auf einer Klaviatur. Das ist eine eigene Übungskomponente.
- **Aufbau einer Psalmodie, Kanzonenstrophe/Barform**: Teile in die richtige Reihenfolge bringen (ordering), Teile einem Schema zuordnen (Stollen, Stollen, Abgesang).
- **Entwicklung der Notation, Entwicklung der Mehrstimmigkeit**: Zeitleiste (timeline) mit Ordnungsaufgabe. Ausschnitte oder Abbildungen von Notationen beziehungsweise Organum-Arten erkennen und zeitlich einordnen (single-choice mit Abbildung).
- **Welt- und Menschenbild (Theozentrismus, Anthropozentrismus)**: Zitate oder Aussagen dem Mittelalter oder der Renaissance zuordnen (quote mit Herkunft, matching), passende Erklärung unter plausiblen falschen auswählen.
- **Analysetext, Einleitungsteil**: Bausteine einer Einleitung erkennen und ordnen, eine gute unter schwächeren Einleitungen auswählen, jeweils mit Begründung. Einen frei geschriebenen Text kann die App nicht prüfen.
- **Hören** (Choral, Organum, Minnesang): Die App kann nichts am Gehör der Lernenden prüfen. Hörbeispiele höchstens als YouTube-Video hinter zwei Klicks.

### Strang und Kompetenzen (Recherche)

- **Strang: `none`.** Die Lernkarte Musik (Kerncurriculum Hessen Sek I) hat keinen Strang für Musik des Mittelalters und keine Oberstufe. Der nächste Strang „Musik im Kontext“ (`kontext`) kennt nur Barock, Klassik, Romantik, 20. Jh. Die App steht deshalb nicht auf der Karte, wird aber normal gelistet. (Vorschlag an `lernapps/apps` für Kompetenzen „Musik des Mittelalters“ ist möglich, später.)
- **Lehrplan:** nicht geprüft. Die Reihenfolge folgt der Themenübersicht der Kursarbeit und dem Material der Erstellerin (Lehrplan Musik Rheinland-Pfalz, Oberstufe, nicht geöffnet).
- **Wiederholung am Anfang** („Das brauchst du hier“, Wiederholungsseite mit Kompetenzen der Karte): `musik/tonleiter-ganzton-halbton`, `musik/dur-tonleiter-bauen`, `musik/tonart-vorzeichen`, mit Link zur App musik-tonhoehe-harmonik.

Kompetenzen nach Kapiteln (eigene, da `strand: none`; ein Satz = eine kurze Seite):

**Kapitel 1 – Geistliche Musik: der Gregorianische Choral**
1. `choral-merkmale`: Ich kann Merkmale des Gregorianischen Chorals nennen (einstimmig, lateinisch, ohne Instrumente, frei fließender Rhythmus) und seine Herkunft erklären (Name nach Papst Gregor I., Schola cantorum, Vereinheitlichung unter Karl dem Großen).
2. `syllabisch-melismatisch`: Ich kann syllabische und melismatische Gesänge am Notenbild unterscheiden und ihrer Funktion zuordnen (Psalm: Text im Mittelpunkt; Alleluia-Jubilus: Ausschmückung).
3. `messe-ordinarium-proprium`: Ich kann die Gesänge der Messe dem Ordinarium oder dem Proprium zuordnen und in die Reihenfolge des Gottesdienstes bringen.
4. `psalmodie`: Ich kann die Teile einer Psalmodie (Initium, Rezitationston, Mediatio, Terminatio, Finalis) am Notenbild benennen und ordnen.

**Kapitel 2 – Notation**
5. `notation-entwicklung`: Ich kann Notationsarten (adiastematische Neumen, Neumen auf Linien, Quadratnotation, Mensuralnotation, heutige Notation, grafische Notation) erkennen, benennen und zeitlich ordnen.
6. `quadratnotation-lesen`: Ich kann die wichtigsten Neumen der Quadratnotation (Punctum, Virga, Pes, Clivis, Torculus, Porrectus, Climacus, Scandicus) benennen und mit C- oder F-Schlüssel in heutige Tonhöhen übertragen.

**Kapitel 3 – Kirchentonarten**
7. `kirchentonarten-stufen`: Ich kann die sechs Kirchentonleitern den Stufen I–VI einer Dur-Tonleiter zuordnen (Ionisch, Dorisch, Phrygisch, Lydisch, Mixolydisch, Äolisch).
8. `kirchentonart-bestimmen`: Ich kann eine gegebene Kirchentonleiter bestimmen („Vorname“ = Anfangston/Finalis, „Nachname“ = Stufe in der Dur-Tonart der Vorzeichen).
9. `kirchentonart-schreiben`: Ich kann eine geforderte Kirchentonleiter (z. B. Es-Lydisch) mit den richtigen Vorzeichen schreiben.
10. `choral-tonart-vermuten`: Ich kann an der Finalis und den Vorzeichen eines Choralausschnitts begründet vermuten, in welcher Kirchentonart er steht.

**Kapitel 4 – Weltliche Musik des Mittelalters**
11. `auffuehrungspraxis`: Ich kann die Begleitformen weltlicher Musik (Bordun, Ostinato, umspielte Melodie/Heterophonie, Improvisation) am Notenbild oder an einer Beschreibung erkennen und benennen.
12. `instrumente-ma`: Ich kann mittelalterliche Instrumente nach Gruppen ordnen und Merkmale der Instrumentalmusik nennen (keine Bassinstrumente, hoch und hell, kleine Besetzungen, laute „Alta Capella“ und leise „Bassa Capella“).
13. `spielleute`: Ich kann Leben, Aufgaben und gesellschaftliche Stellung der Spielleute beschreiben (fahrend, vielseitige Unterhalter, außerhalb der Ständeordnung, „unehrlich“, von der Kirche bekämpft).
14. `vaganten-carmina-burana`: Ich kann Vaganten von anderen Spielleuten unterscheiden und die Carmina Burana einordnen (Fund 1803 in Benediktbeuern, Lieder aus dem 12./13. Jh., vier Abteilungen, Vertonung durch Carl Orff).
15. `minnesang`: Ich kann Troubadours, Trouvères und Minnesänger zeitlich und räumlich einordnen und hohe und niedere Minne unterscheiden.
16. `minne-topoi`: Ich kann Liedarten der Minne (Minnelied der hohen Minne, Pastourelle, Tagelied, Kreuzlied, Klagelied/Trauerlied, Spruchlied) an ihrem Inhalt erkennen.
17. `barform`: Ich kann in einem Lied Kanzonenstrophe und Barform erkennen: Stollen, Gegenstollen (Aufgesang) und Abgesang mit Reimschema und Melodieschema A A B.
18. `mehrstimmigkeit`: Ich kann Arten des Organums (Parallelorganum, freies Organum mit Gegenbewegung, melismatisches Organum) am Notenbild erkennen, ihre Merkmale benennen und zeitlich ordnen.

**Kapitel 5 – Übergang zur Renaissance**
19. `weltbild-wandel`: Ich kann den Wandel vom geozentrischen zum heliozentrischen Weltbild beschreiben.
20. `menschenbild-wandel`: Ich kann Aussagen dem Theozentrismus (Mittelalter) oder dem Anthropozentrismus (Renaissance) zuordnen und den Unterschied erklären.

**Kapitel 6 – Über Musik schreiben: der Analysetext**
21. `fachsprache`: Ich kann Beobachtungen zu Melodik, Rhythmik, Harmonik, Dynamik, Tempo, Form und Besetzung fachlich korrekt formulieren (richtige von fehlerhaften Formulierungen unterscheiden).
22. `analysetext-aufbau`: Ich kann die Teile eines Analyse- und Interpretationstextes (Einleitung, Hauptteil, Schluss) und ihre Inhalte zuordnen.
23. `einleitung-schreiben`: Ich kann für eine Einleitung die nötigen Angaben (Komponist, Titel, Entstehung, Gattung, Tonart; bei Textvorlage Autor, Sprache, Inhalt) auswählen und eine gelungene von einer schwachen Einleitung unterscheiden.

### Seiten und Kapitel

Eine Kompetenz = eine kurze Seite. Mit `strand: none` nennen die Seiten keine Kompetenzen der Karte; die ids oben sind die Dateinamen der Seiten.

| Kapitel (Ordner) | Seiten in Reihenfolge | Voraussetzungen, die die App nicht übt |
|---|---|---|
| `grundlagen` | `das-brauchst-du` (Wiederholung) | Ganz-/Halbton, Dur-Tonleiter, Vorzeichen der Dur-Tonarten → Wiederholungsseite + Link zu musik-tonhoehe-harmonik |
| `choral` | `choral-merkmale`, `syllabisch-melismatisch`, `messe-ordinarium-proprium`, `psalmodie` | Noten im Violinschlüssel lesen (Link) |
| `notation` | `notation-entwicklung`, `quadratnotation-lesen` | Notennamen im Violin- und Bassschlüssel (Link) |
| `kirchentonarten` | `kirchentonarten-stufen`, `kirchentonart-bestimmen`, `kirchentonart-schreiben`, `choral-tonart-vermuten` | Dur-Tonleiter, Vorzeichen/Quintenzirkel (Wiederholungsseite) |
| `weltliche-musik` | `auffuehrungspraxis`, `instrumente-ma`, `spielleute`, `vaganten-carmina-burana`, `minnesang`, `minne-topoi`, `barform`, `mehrstimmigkeit` | Intervalle Quarte/Quinte/Oktave für Bordun und Organum (Link) |
| `renaissance` | `weltbild-wandel`, `menschenbild-wandel` | keine |
| `analysetext` | `fachsprache`, `analysetext-aufbau`, `einleitung-schreiben` | Musikalische Parameter (kurz auf `fachsprache` wiederholt) |

- `choral-tonart-vermuten` braucht `kirchentonart-bestimmen` und `psalmodie` (Finalis): steht deshalb am Ende von Kapitel `kirchentonarten`.
- `mehrstimmigkeit` braucht `choral-merkmale` (vox principalis = Choralmelodie) und steht am Ende der weltlichen Musik, wie im Material. (guess: Das Material ordnet sie der weltlichen Musik zu, obwohl das Organum aus der Kirchenmusik kommt; die Seite sagt das.)
- `einleitung-schreiben` nutzt als Beispiel ein Lied der Carmina Burana (`vaganten-carmina-burana`), deshalb kommt das Kapitel Analysetext zuletzt.
- Selbsteinschätzung: eine pro Kapitel (guess), weil die App fürs Üben vor einer Arbeit gedacht ist.

### Lernweg und typische Fehler pro Kompetenz

Die Hürden sind noch offen (Antwort „weiß ich noch nicht“). Die Fehler unten sind abgeleitet aus Material und Übungen (guess).

- `choral-merkmale`: Lernende vergleichen zuerst zwei kurze Notenbilder (Choral und ein Dur-Lied mit Takt) und finden selbst Unterschiede; dann Merkmale. Fehler: „Choral = mehrstimmiger Chor“ (Wort „Choral“), „mit Orgel begleitet“, „Gregor hat ihn komponiert“.
- `syllabisch-melismatisch`: Töne pro Silbe in Beispielen zählen, daraus die Regel. Fehler: melismatisch mit „mehrstimmig“ verwechseln; Psalm als melismatisch einordnen.
- `messe-ordinarium-proprium`: aus „immer gleicher Text“ vs. „wechselt mit dem Feiertag“ ableiten; Reihenfolge der zehn Teile ordnen. Fehler: Ordinarium/Proprium vertauscht; Alleluia zum Ordinarium.
- `psalmodie`: Teile an der Melodiekurve zeigen (Anstieg, gleichbleibender Ton, Einschnitt, Schluss), dann benennen. Fehler: Mediatio und Terminatio vertauscht; Rezitationston mit Finalis verwechselt.
- `notation-entwicklung`: Merkmale beobachten (Linien? Notenköpfe? Takt?) und daraus die Reihenfolge ableiten. Fehler: grafische Notation für „sehr alt“ halten; Quadratnotation und Mensuralnotation verwechseln.
- `quadratnotation-lesen`: Schlüssel finden, Ton zählen, Neume Ton für Ton lesen. Fehler: Pes von unten nach oben vs. Clivis falsch gelesen; C-Schlüssel als Violinschlüssel gelesen (Ton um eine Terz/Quinte verschoben).
- `kirchentonarten-stufen`: auf der Klaviatur von jeder Stufe der C-Dur-Tonleiter aus spielen, Halbtonschritte sehen. Fehler: Reihenfolge der Namen (Phrygisch/Lydisch vertauscht); Stufe VII (Lokrisch) erwartet.
- `kirchentonart-bestimmen`: Schritt für Schritt wie im Material (Finalis → Dur-Tonart der Vorzeichen → Stufe → Name); erzeugte Aufgaben mit neuen Tonleitern. Fehler: falsche Dur-Tonart zu den Vorzeichen; Stufe falsch gezählt (von 0 statt 1); Anfangston statt Finalis.
- `kirchentonart-schreiben`: Stufe des Modus → von welcher Dur-Tonart ist der Ton diese Stufe → Vorzeichen setzen; Übungskomponente auf Klaviatur/Notenzeile. Fehler: Dur-Tonart ohne nötiges Vorzeichen (H-Dur statt B-Dur bei Es-Lydisch, wie im Material); Vorzeichen vergessen.
- `choral-tonart-vermuten`: Schlusston und Tonvorrat eines kurzen Choralausschnitts prüfen, Begründung auswählen. Fehler: vom ersten Ton statt vom Schlusston ausgehen; „Moll“ statt Kirchentonart.
- `auffuehrungspraxis`: Stimmen eines kurzen Arrangements anschauen und die Rolle jeder Stimme bestimmen. Fehler: Bordun und Ostinato verwechseln; Heterophonie als „echte Mehrstimmigkeit“ deuten.
- `instrumente-ma`: Instrumente zuordnen (Streich-, Blas-, Zupf-, Schlaginstrumente; laut/leise), daraus Merkmale ableiten. Fehler: Orchester mit vielen gleichen Instrumenten annehmen; Bassinstrumente erwarten; Klarinette als mittelalterlich.
- `spielleute`: aus Quellenaussagen (Ständeordnung, Kleidung, Verbote) auf die Stellung schließen. Fehler: Spielleute als angesehene Hofmusiker sehen; nur als Musiker (nicht Gaukler, Erzähler).
- `vaganten-carmina-burana`: Liedinhalte den vier Abteilungen zuordnen; Sprache und Inhalt → wer war der Autor. Fehler: Carmina Burana als Werk Orffs aus dem Mittelalter; Vaganten = ungebildete Spielleute (sie waren Studenten und Kleriker, Latein).
- `minnesang`: Karte/Zeitleiste: Südfrankreich → Nordfrankreich → deutscher Raum; Liebesideal aus kurzen Beschreibungen ableiten. Fehler: hohe Minne als erfüllte Liebe; Minnesänger als fahrende Spielleute (sie waren adlig).
- `minne-topoi`: kurze Inhaltsangaben einer Liedart zuordnen. Fehler: Tagelied und Pastourelle vertauscht.
- `barform`: Reimschema einer Strophe markieren und daraus Stollen/Abgesang ableiten; Melodieschema A A B. Fehler: A B A statt A A B; Aufgesang nur als ein Stollen.
- `mehrstimmigkeit`: zwei Stimmen vergleichen (gleiche Richtung? gleiches Intervall? viele Töne gegen einen?) und daraus die Art bestimmen; Zeitleiste ordnen. Fehler: freies und melismatisches Organum vertauscht; Hauptstimme immer oben annehmen.
- `weltbild-wandel`: Abbildung beschreiben (was steht in der Mitte?), dann zuordnen. Fehler: geo- und heliozentrisch vertauscht.
- `menschenbild-wandel`: kurze, eigene Umschreibungen von Aussagen (Augustinus vs. Pico della Mirandola) zuordnen und begründen. Fehler: Renaissance = gottlos (dabei bleibt Religion wichtig, aber das menschliche Handeln rückt in den Fokus).
- `fachsprache`: Formulierungen verbessern bzw. die fachlich richtige wählen. Fehler: „laut/leise“ statt Dynamikbegriff; Tonsprung und Tonschritt verwechselt; Ambitus ohne Tonangaben.
- `analysetext-aufbau`: Sätze eines Textes den Teilen zuordnen und ordnen. Fehler: Analyse-Einzelheiten in die Einleitung; Schluss bringt neue Beobachtungen.
- `einleitung-schreiben`: aus einer Liste nötige Angaben auswählen, Bausteine ordnen, zwei Einleitungen vergleichen. Fehler: Taktangaben oder Bewertung in der Einleitung; Textgrundlage vergessen.

### Umfang

- **Drin:** Themen 3–5 der Kursarbeits-Übersicht (geistliche und weltliche Musik des Mittelalters, Wandel des Welt- und Menschenbildes) und Thema 2 (Analysetext, vor allem Einleitung). 7 Kapitel, 1 Wiederholungsseite + 23 kurze Seiten.
- **Draußen, mit Grund:**
  - Thema 1 (Grundwissen Musiktheorie: Parameter, Schlüssel, Intervalle, Dur/Moll): eigene App, vielleicht später; jetzt Wiederholungsseite + Link zu musik-tonhoehe-harmonik.
  - Authentisch/plagal, Repercussa, Hypo-Modi, Lokrisch: nicht im Material, nicht in der Übersicht. (Meine Begriffsliste im Interview nannte Repercussa und authentisch/plagal; sie fallen weg.)
  - Notre-Dame-Schule (Leonin, Perotin), Ars nova: nicht im Material.
  - Dies-Irae-Vertonungen des 19. Jh. (Berlioz, Liszt), Kursarrangements (Bache, bene venies; In taberna): Höraufgaben und Musizieren, das die App nicht prüfen kann.
  - Frei geschriebene Analysetexte: kann die App nicht bewerten.
- **Datenbereich:**
  - Kirchentonleitern: die sechs Modi Ionisch bis Äolisch, auf allen Grundtönen, deren Dur-Tonart höchstens 5 Vorzeichen hat (im Bau von 6 auf 5 verringert, damit keine Grundtöne wie Ces oder Ais vorkommen) (Finalis und Modus werden daraus erzeugt; keine Doppelkreuze/Doppel-b).
  - Quadratnotation: 4-Linien-System, C-Schlüssel auf jeder Linie und F-Schlüssel auf der 3. oder 4. Linie (guess), die acht Neumen aus der Kompetenz; Bistropha, Quilisma, Liqueszenz usw. nur in der Übersicht, nicht geübt.
  - Messe: die zehn Gesänge aus dem Material (5 Ordinarium, 5 Proprium).
  - Notenbilder: selbst gezeichnete SVG, keine Scans aus dem Material.
- **Sprache:** nur Deutsch, Du-Form (von der Erstellerin bestätigt).
- **Hören:** Hörbeispiele nur als YouTube-Videos hinter zwei Klicks, ohne Pflicht; keine Aufgabe hängt davon ab.

### Lerner-Check der Musterseite (behoben)

- Strich nach einer Silbe (Melisma-Linie) war nicht erklärt → Satz im Einstieg und in den Bildbeschreibungen.
- Widersprüchliche Rückmeldungen beim Zählen auf „ia“ → beide Meldungen sagen jetzt: vom Ton direkt über der Silbe bis zum Ende des Strichs.
- Erste Zählaufgabe verriet die Antwort („acht Silben“) → Frage ohne Silbenzahl, Fehler „9“ (Hilfslinie mitgezählt) ergänzt.
- Sequenz, Psalm, Kyrie unerklärt → je ein kurzer Satz bei der ersten Nennung; Jubilus wird direkt am Notenbild B benannt.
- Psalm-Frage war reines Wiedererkennen → neue Situation (Kloster, 20 Verse, alle singen mit).
- Zuordnen per Ausschlussverfahren lösbar → eine Bedeutung bleibt übrig (Mehrstimmigkeit).
- „Gemeinschaft“ vs. „Gemeinde“ → Konvent/Gemeinde erklärt, Aussage „alle Gläubigen“.
- Hörauftrag nahm die Antwort vorweg → offene Hörfragen; Hinweis auf englische Videotitel.
- „Als Nächstes“ stand unter jedem Schritt → in den letzten Abschnitt verschoben. (Ein Link zur nächsten Seite erscheint, sobald es sie gibt.)
- Liedtext in den Notenbildern bei 360 px zu klein → Schrift 18, mehr Abstand zwischen den Tönen.

### Gesamt-Check der App (behoben)

- Wiederholungsseite: nannte nur die Kirchentonarten; Intervalle fehlten, obwohl Notation, Bordun und Organum sie brauchen → Hinweis allgemein, Kompetenz `musik/intervall-benennen` ergänzt; Kirchentonarten-Seite verweist zurück.
- Widersprüche zwischen Seiten: „nur Männer und Knaben“ vs. Gemeinde (Merkmale), Kyrie „am Anfang der Messe“ vs. Introitus, Merke zum Melisma vs. Solisten/Schola, „Choral in heutiger Notation“, „bisher alles einstimmig“ vs. Heterophonie, Vorname „immer der Anfangston“ vs. Schlusston bei Melodien → alle angeglichen.
- Begriffe vor ihrer Einführung oder ohne Erklärung: Jubilus, Schola, Kadenz, Kanzone, Renaissance, Gattung/Kantate, Carmina Burana und Spielleute auf der Seite Aufführungspraxis → erklärt oder umformuliert.
- Fakten nur im Feedback: Entstehungszeit der Instrumente, Grund für die Warnung der Kirche, Musik des Minnesangs, Zeitfolge bei Kopernikus → in den Erklärtext der Seiten.
- Vaganten als „Gruppe der Spielleute“ unklar → „neben den Spielleuten“.
- Kirchentonleiter schreiben: falsche Antwort ohne Hinweis → neue Meldung „Bei n von 8 Noten stimmt das Vorzeichen noch nicht“; Auswahlfelder heißen jetzt „Finalis (Vorname)“ und „Kirchentonart (Nachname)“.
- Glossar: Einträge verwiesen auf Bilder („wie Stimme C“) → entfernt; neue Einträge Jubilus, Schola, Psalmodie, Finalis, Neumen, Kanzone, Ambitus, Gattung, Theo- und Anthropozentrismus.
- Notenbilder mit vielen Tönen (Kyrie, Alleluia) enger gesetzt, damit sie am Handy größer erscheinen.

### Quellen (geöffnet)

Material der Erstellerin (bleibt lokal, nur Richtschnur, nichts wörtlich): Themenübersicht der Kursarbeit; ABs zu Gregorianik, Psalmodie, Notation, Quadratnotation, Kirchentonarten (inkl. Übungen mit Lösungen), Aufführungspraxis, Instrumente, Spielleute, Vaganten/Carmina Burana, Minne/Barform, Mehrstimmigkeit, Weltbild, Analysetext, Fachsprache.

Zweite Quellen, deutsche Wikipedia (Text CC BY-SA 4.0; nur Fakten übernommen, keine Sätze), geöffnet am 2026-11-28:
- https://de.wikipedia.org/wiki/Gregorianischer_Choral – „Gregorianischer Choral“ – verified
- https://de.wikipedia.org/wiki/Psalmodie – „Psalmodie“ – verified
- https://de.wikipedia.org/wiki/Neume – „Neume“ – verified
- https://de.wikipedia.org/wiki/Quadratnotation – „Quadratnotation“ – verified
- https://de.wikipedia.org/wiki/Kirchentonart – „Kirchentonart“ – verified
- https://de.wikipedia.org/wiki/Heterophonie – „Heterophonie“ – verified
- https://de.wikipedia.org/wiki/Bordun – „Bordun“ – verified
- https://de.wikipedia.org/wiki/Spielmann – „Spielmann“ – verified
- https://de.wikipedia.org/wiki/Carmina_Burana – „Carmina Burana“ – verified
- https://de.wikipedia.org/wiki/Minnesang – „Minnesang“ – verified
- https://de.wikipedia.org/wiki/Barform – „Barform“ – verified
- https://de.wikipedia.org/wiki/Organum – „Organum“ – verified
- https://de.wikipedia.org/wiki/Anthropozentrismus und https://de.wikipedia.org/wiki/Theozentrismus – verified
- https://de.wikipedia.org/wiki/Dies_irae – „Dies irae“ – verified
- Nicht geprüft (Wikipedia antwortete mit „zu viele Anfragen“): Kanzone (Literatur), Musik des Mittelalters, Notre-Dame-Schule, Mensuralnotation. Vagant: nur Begriffsklärung, keine passende Quelle → weggelassen, Fakten aus „Carmina Burana“ und „Spielmann“.
- Hörbeispiele (YouTube): noch nicht gesucht; jede Video-ID wird in Code über oEmbed geprüft.

### Wo Material und Quellen voneinander abweichen

- **Gregor I.:** Das Material sagt, Gregor I. habe um 600 die Sammlung veranlasst. Laut Wikipedia ist der Choral nach ihm benannt, Historiker sehen ihn aber nicht als Komponisten oder Herausgeber; das ist eine spätere Überlieferung (Legende). Die App sagt: „benannt nach Papst Gregor I.; dass er die Gesänge selbst gesammelt hat, ist eine Überlieferung“.
- **Ionisch und Äolisch:** Das Material nutzt sechs Kirchentonleitern nach Stufen. Ionisch und Äolisch wurden erst 1547 von Glarean als eigene Modi beschrieben. Die App folgt dem Material und erwähnt das in einem Hinweis.
- **Hohe/niedere Minne:** Die Begriffe stammen aus der späteren Forschung (Romantik). Die App nutzt sie wie das Material, mit kurzem Hinweis.
- **Orffs Carmina Burana:** komponiert 1935/36 (so im Einleitungsbeispiel), uraufgeführt 1937 (so im Infotext). Die App nennt beides genau so.
- **Arten des Organums im AB Mehrstimmigkeit:** Die Überschriften sind auf dem AB leer. Meine Zuordnung (guess): 1. Parallelorganum mit Oktavverdopplungen, 2. Quartorganum mit Seitenbewegung (Rex caeli, Musica enchiriadis), 3. freies Organum, Note gegen Note, Gegenbewegung (11. Jh.), 4. melismatisches Organum (Santiago de Compostela, ca. 1125).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Inhaltlich nehmen wir das so. Ggf. müssen wir noch eine Runde drehen. Und ja, bitte die Du-Form.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn.
  - Antwort: „Die Lernenden sollen die Themen können, die in der Datei Themen der KA 11-1 genannt werden. Die Materialien dienen als Orientierung dafür, was zu diesen Themen im Unterricht behandelt wurde.“
- Learners: subject, school year, prior knowledge.
  - Antwort: „1. Halbjahr, Jahrgangsstufe 11, Gymnasium Rheinland Pfalz, Grundkurs Musik. Was sie schon können, weiß ich nicht.“
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
  - Antwort: „Die App soll abwechslungsreich sein und eher kleine kurze Einheiten mit viel Interaktion enthalten. Keine Textwüsten.“ (Ein Vorbild wurde nicht genannt.)
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
  - Antwort: „Wo die Hürden sind, weiß ich noch nicht.“
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
  - Antwort: „Ich stimme zu und habe kein eigenes Material“ (auf den Vorschlag: Claude schreibt Erklärungen und Aufgaben selbst, das Material in `material/` dient nur als Richtschnur, nichts wird wörtlich übernommen).
- Amount: how much content in the first version; what comes later.
  - Antwort: „ja, jetzt die Mittelalter-App und die andere vielleicht später.“ (auf den Vorschlag: diese App = Themen 3–5 der Übersicht plus Einleitung eines Analysetextes mit Beispielen aus dem Mittelalter; Musiktheorie über eine Wiederholungsseite und einen Link zur App musik-tonhoehe-harmonik; Alt-/Tenorschlüssel, übermäßige/verminderte Intervalle, Moll-Varianten vielleicht später als eigene App).
- Languages: German only, or German and English. Never English only.
  - Antwort: „Nur Deutsch“
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
  - fixed by the archetype (Aussehen der Laufzeitumgebung: ruhig wie ein Arbeitsblatt, dunkler Modus folgt dem Gerät).
- Terms: the creator's words for the main things in the app, used everywhere.
  - Antwort: „Passt erstmal.“ (auf den Vorschlag: Gregorianischer Choral, Kirchentonarten, Finalis, Repercussa, authentisch/plagal, Quadratnotation, Spielleute, Vaganten, Minnesang, Kanzonenstrophe/Barform mit Stollen und Abgesang, Organum, Theozentrismus/Anthropozentrismus). „Ich sorge nur für die erste Version der App anhand der Materialien. Die inhaltliche Qualitätskontrolle macht dann jemand anders.“
- Finding the app: what teachers and parents would search for.
  - Antwort: „Daher kann ich auch noch nicht sagen, wonach Lehrkräfte suchen würden. Ist es möglich, die App schon vor Veröffentlichung zu testen?“ → Suchbegriffe (guess) im Eintrag aus den Kapitelthemen; vor der Veröffentlichung gibt es eine Vorschau zum Testen.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: ja

### Content method

**Aufbau (Map the content)**

- `strand: none`, Sprache `[de]`, Du-Form. 7 Kapitel wie unter „Seiten und Kapitel“ (Notes); Seiten-Dateinamen = Kompetenz-ids. Kapitel `grundlagen` = eine Wiederholungsseite (`recap: [musik/tonleiter-ganzton-halbton, musik/dur-tonleiter-bauen, musik/tonart-vorzeichen]`, Text nennt jede Kompetenz mit Namen, 1–2 Kontrollfragen, Link zur App musik-tonhoehe-harmonik).
- Abschnitte mit festen ids auf jeder Seite: `einstieg` (kleine Aufgabe vor der Erklärung), `erklaerung` (kurz, mit Abbildung/Tabelle/Zeitleiste), `beispiel` (nur wo ein Vorgehen gezeigt wird: Kirchentonarten, Quadratnotation, Barform, Einleitung), `uebung` (mind. 4 Übungen, leicht → schwer), `hoeren` (optional: ein YouTube-Video hinter zwei Klicks, mit Hörauftrag). Titel je Seite passend, z. B. „Was fällt dir auf?“, „So erkennst du …“.
- Pro Seite höchstens ca. 250 Wörter Erklärtext (Erstellerin: „keine Textwüsten“), Abbildung oder Übung spätestens im 2. Block.
- Datendateien (`src/data/`): `notation.yaml` (Notationsarten mit Zeit, Merkmal – Zeitleiste + Ordnungsaufgaben), `mehrstimmigkeit.yaml` (Organum-Arten mit Zeit, Merkmal), `messe.yaml` (10 Gesänge: Name, Teil, Position), `kirchentonarten.yaml` (6 Modi: Name, Stufe, Halbtonlage), `kirchentonleitern.yaml` (alle Grundton × Modus bis 6 Vorzeichen, erzeugt – für `generated`, siehe Muster 8).
- Abbildungen: selbst gezeichnete SVG in `src/images/` (`source: eigene Zeichnung`, `licence: CC-BY-4.0`): Notenbeispiele (Choral syllabisch/melismatisch, Psalmodie-Formel, Neumen, Organum-Ausschnitte, Bordun/Ostinato-Stimmen, Barform-Schema), schematische Weltbilder. Melodien nur gemeinfreie mittelalterliche (z. B. „Dies irae“, Psalmton, Palästinalied von Walther von der Vogelweide) – neu gesetzt, keine Scans. Abbildungen von Instrumenten: gemeinfreie Bilder von Wikimedia Commons (z. B. Codex Manesse, Cantigas de Santa Maria) mit Quelle und Lizenz, jede vorher geprüft; nichts gefunden → Tabelle statt Bild.
- Zitate: nur gemeinfreie Originale (lateinisch) oder eigene Umschreibungen, als Umschreibung gekennzeichnet; keine Übersetzungen aus dem Material (Urheberrecht).
- Selbsteinschätzung pro Kapitel (`selfAssessment`), außer `grundlagen`.
- Tutor: Zusatzregel „Musik-Grundkurs Jgst. 11, Vorbereitung auf eine Kursarbeit; Fachbegriffe wie in der App“.
- Ein späteres Kapitel (z. B. Renaissance-Musik) kommt als neuer Ordner mit `chapter.yaml`, Seiten nach demselben Abschnittsschema, Fakten in eine Datendatei, falls Zeitleiste/`generated`.

**Übungsmuster** (Name · Art der Kompetenz · Form · Beispiel · Daten)

1. **Begriff zuordnen** · zuordnen, benennen · `matching` Begriff ↔ Bedeutung/Merkmal, 4–6 Paare · Bordun ↔ „Liegeton aus Grundton und Quinte“ · –. Auf: auffuehrungspraxis, messe, minne-topoi, menschenbild, analysetext-aufbau.
2. **Merkmal wählen** · erkennen · `single-choice`/`multiple-choice`, falsche Optionen = echte Merkmale anderer Gattungen/Epochen, jede mit `info` warum nicht · „Welche Merkmale hat der Gregorianische Choral?“ (einstimmig ✓, Orgelbegleitung ✗ …) · –. Auf allen Seiten höchstens die Hälfte der Übungen (`explainer-interaction`).
3. **Stimmt das?** · beurteilen · `true-false` mit Begründung in `explanation` · „Minnesänger waren meist fahrende Spielleute.“ (falsch, sie waren adlig) · –. Auf: spielleute, minnesang, instrumente-ma, choral-merkmale.
4. **Zeitlich ordnen** · ordnen · `timeline` aus Datendatei + `generated` mit `pick: 3, distinct: true`, `compare: order`, Fehler = umgekehrte Reihenfolge · drei Notationsarten ordnen · `notation.yaml`, `mehrstimmigkeit.yaml`, `messe.yaml` (Reihenfolge der Messe).
5. **Teile ordnen** · Aufbau ordnen · `ordering` (feste Reihenfolge) · Initium → Rezitationston → Mediatio → Terminatio → Finalis; Stollen → Gegenstollen → Abgesang; Einleitung → Hauptteil → Schluss · –.
6. **Am Notenbild erkennen** · ablesen, erkennen · `single-choice` mit `material: figure` (eigenes SVG), Abbildung zeigt nur das Gegebene · Organum-Ausschnitt → Art; Notenbild → syllabisch/melismatisch · –.
7. **Zählen am Notenbild** · ablesen · `number` (ganzzahlig) mit `mistakes` · „Wie viele Töne singst du auf der Silbe ‚-ia‘?“ · –.
8. **Kirchentonart bestimmen (erzeugt)** · bestimmen · `generated`: Datensatz aus `kirchentonleitern.yaml` (alle Kombinationen Grundton × Modus mit höchstens 6 Vorzeichen, je Datensatz: Finalis, Vorzeichen, Dur-Tonart, Stufe, Name) gezogen; Aufgabe als Text („Tonleiter von G bis G mit 3 b“), Antwort `choice` aus den sechs Modi; `mistakes`: Nachbarstufe (verzählt), Name der Dur-Tonart als Stufe I; `steps` mit allen Zahlen aus dem Datensatz · `kirchentonleitern.yaml` (statt `durtonarten.yaml`; aus `kirchentonarten.yaml` und den Dur-Tonarten per Skript erzeugt).
9. **Kirchentonleiter am Notenbild** · bestimmen und schreiben · Übungskomponente `Kirchentonleiter` (siehe unten), zusätzlich zu Muster 8.
10. **Neumen lesen** · übertragen · Übungskomponente `NeumenLesen` (siehe unten) + `matching` Neume ↔ Name mit SVG-Tabelle.
11. **Quelle deuten** · interpretieren · `quote` (gemeinfrei, oder als Umschreibung gekennzeichnet) + `single-choice` zur Aussage · Augustinus-/Pico-Umschreibung → Theo-/Anthropozentrismus · –.
12. **Bessere Formulierung wählen** · fachlich formulieren · `single-choice` aus vier Sätzen zur selben Beobachtung, `info` nennt den Fehler (Alltagswort, falscher Fachbegriff, ohne Beleg) · „Die Melodie hat einen großen Ambitus (d–a')“ vs. „Die Melodie geht weit hoch“ · –.
13. **Eigene Einleitung** · schreiben · `open-task` mit 3–5 Punkten (Quelle: Abschnitte der Seite) + Musterlösung; nur auf `einleitung-schreiben` · Einleitung zu einem Lied der Carmina Burana · –.

**Was eine Antwort richtig macht (Prüfen nach Eigenschaft)**

- Mehrfachauswahl: jede richtige Option muss gewählt sein; jede falsche Option erklärt in `info`, zu welcher Gattung/Epoche sie gehört.
- Ordnen nur, wo die Reihenfolge feststeht (Messe, Psalmodie, Barform, Zeitleiste); keine Ordnungsaufgabe mit gleichem Jahrhundert.
- Kirchentonart bestimmen: richtig ist der Name des Modus; bei enharmonisch gleichen Grundtönen wird nur der notierte genommen (Datenbereich ohne Doppelvorzeichen).
- Kirchentonleiter schreiben: richtig ist jede Tonfolge, deren Halbtonschritte an den Stellen des Modus liegen und deren Stammtöne lückenlos aufsteigen (also Es-F-G-A-B-C-D-Es; „Dis“ statt „Es“ ist falsch, weil der Grundton vorgegeben ist).

**Komponenten** (nur wo kein Block reicht, `prefer-built-in-block`)

- `Klaviatur` (Anzeige, keine Übung): eine Oktave Klaviatur, Lernende wählen einen Startton der C-Dur-Tonleiter; die Komponente markiert die acht weißen Tasten und zeigt, wo die Halbtonschritte liegen. Warum: Die Lage der Halbtonschritte je Stufe soll man ausprobieren, nicht nur ablesen; ein festes Bild zeigt nur einen Fall. `nojs`: Tabelle der sechs Modi mit Halbtonlagen. Seite: `kirchentonarten-stufen`.
- `Kirchentonleiter` (Übung, Prop `modus: bestimmen | schreiben`): zeichnet ein Notensystem (Violinschlüssel) mit acht Tönen.
  - `bestimmen`: Tonleiter mit Vorzeichen gezeigt, Lernende wählen Grundton und Modus; `reason` nennt den Fehler (Modus der Nachbarstufe → „verzählt“; Dur-Tonart genannt → „das ist die Dur-Tonart der Vorzeichen, gesucht ist die Stufe“).
  - `schreiben`: Grundton und Modus vorgegeben, acht Stammtöne stehen da, Lernende setzen pro Note ♯/♭/keins (Tasten, 44 px); prüft die Halbtonlage. `reason`: fehlendes Vorzeichen an Stufe x; Vorzeichen der falschen Dur-Tonart.
  - Kann nicht: Notenköpfe frei setzen oder andere Schlüssel; nur Violinschlüssel, Bereich d'–g''.
  - Warum Komponente: Die Abbildung ändert sich mit jeder Aufgabe, `generated` kann keine Abbildung zeigen.
- `NeumenLesen` (Übung): zeichnet ein 4-Linien-System mit C- oder F-Schlüssel und eine Neume (aus den acht); Lernende wählen die Tonnamen der Töne der Reihe nach (Auswahllisten). `reason`: Schlüssel falsch gelesen (Töne um eine feste Stufe verschoben), Reihenfolge der Töne einer Neume vertauscht (Clivis/Pes). Kann nicht: ganze Choralzeilen; nur eine Neume pro Aufgabe. Warum: wechselnde Abbildung je Aufgabe.
- Jede Übungskomponente zählt nicht als Pflichtübung: die Seite hat zusätzlich Fragen bzw. `generated` (Muster 8, 10).

**Engagement pro Seite** (Einstieg · Wechsel · Belohnung · Geschichte: keine – Jgst. 11, die Seiten tragen sich über echte Stücke)

- `choral-merkmale`: zwei Notenbilder vergleichen, 3 Unterschiede wählen · ansehen/lesen/zuordnen · „Du erkennst einen Choral am Notenbild.“
- `syllabisch-melismatisch`: Töne pro Silbe zählen (number) · zählen/lesen/zuordnen · eigene Einordnung von Psalm und Alleluia.
- `messe-ordinarium-proprium`: „Welche Texte sind jeden Sonntag gleich?“ · Tabelle/ordnen/zuordnen · die ganze Messe in Reihenfolge gelegt.
- `psalmodie`: Melodiekurve: wo bleibt der Ton gleich? · Abbildung mit Markern/benennen/ordnen · Psalmformel selbst gegliedert.
- `notation-entwicklung`: drei Notenbilder nach Alter schätzen · Zeitleiste/ordnen/erkennen · Zeitleiste aller Notationen selbst gebaut.
- `quadratnotation-lesen`: Wo ist der Schlüssel? · Beispiel/Komponente lesen/übertragen · erste Choralzeile selbst übertragen.
- `kirchentonarten-stufen`: auf der Klaviatur von D aus nur weiße Tasten · Komponente/Tabelle/zuordnen · alle sechs Namen in Reihenfolge.
- `kirchentonart-bestimmen`: G mit 3 b – welche Dur-Tonart? · Schritt-Beispiel/erzeugte Aufgaben · beliebige Kirchentonleitern bestimmen.
- `kirchentonart-schreiben`: Es-Lydisch: Fehler im Beispiel finden · Beispiel/Komponente Tonleiter bauen · eigene Tonleiter geschrieben.
- `choral-tonart-vermuten`: Schlusston finden · Notenbild/Begründung wählen · Tonart eines echten Chorals begründet.
- `auffuehrungspraxis`: Stimmen eines Arrangements beschreiben · Notenbild mit Markern/zuordnen · eigenes Arrangement aus Bausteinen geplant (Auswahl).
- `instrumente-ma`: „Welche Instrumente gab es schon?“ · Bild/sortieren/richtig-falsch · Besetzung für ein Fest gewählt.
- `spielleute`: Quellenaussage deuten · Zitat/Auswahl/richtig-falsch · Stellung der Spielleute erklärt.
- `vaganten-carmina-burana`: Liedanfang einer Abteilung zuordnen · Zeitleiste/zuordnen · Autor eines Liedes erschlossen.
- `minnesang`: Karte/Zeitleiste ordnen · zuordnen/auswählen · hohe und niedere Minne unterschieden.
- `minne-topoi`: Inhaltsangabe → Liedart · zuordnen/auswählen · alle Liedarten erkannt.
- `barform`: Reimschema einer Strophe markieren · Beispiel/ordnen/zuordnen · Palästinalied gegliedert.
- `mehrstimmigkeit`: zwei Stimmen: gleiche Richtung? · Notenbilder/Zeitleiste/erkennen · Entwicklung geordnet.
- `weltbild-wandel`: Was steht in der Mitte? · Abbildung/zuordnen · Wende erklärt.
- `menschenbild-wandel`: Aussage → Gott oder Mensch im Zentrum? · Umschreibungen/zuordnen/Erklärung wählen · Wandel begründet.
- `fachsprache`: schwachen Satz verbessern · Tabelle/auswählen/zuordnen · fachlich korrekte Sätze gebildet.
- `analysetext-aufbau`: Sätze in Teile sortieren · ordnen/zuordnen · Gliederung eines Textes erstellt.
- `einleitung-schreiben`: fehlende Angabe finden · Beispiel/auswählen/ordnen/offene Aufgabe · eigene Einleitung mit Musterlösung verglichen.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite choral/syllabisch-melismatisch: alle vier Abschnitte (einstieg, erklaerung, uebung, hoeren), zwei eigene SVG-Notenbilder (syllabischer Psalmvers, melismatisches Alleluia), Übungen: Zählen (number), Zuordnen (matching), Merkmal wählen, Am Notenbild erkennen; zeigt Aussehen, Länge und Übungsmix aller Seiten
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: videotitel auf englisch ist total ok. passt so, sieht gut aus
- [x] Kapitel grundlagen: Wiederholungsseite das-brauchst-du (Ganz-/Halbton, Dur-Tonleiter, Vorzeichen) mit 2 Kontrollfragen und Link zu musik-tonhoehe-harmonik
- [x] Kapitel choral: Seiten choral-merkmale, messe-ordinarium-proprium (Datendatei messe.yaml), psalmodie (labelled-figure Psalmformel) nach der Musterseite, mit Selbsteinschätzung
- [x] (skipped: versehentlich direkt hinter Kapitel choral eingefügt; als eigene Aufgabe nach allen Seiten neu angelegt) Selbsteinschätzungen aller Kapitel außer grundlagen (Skill lernapps-explainer-self-assessment)
- [x] Kapitel notation: notation-entwicklung (notation.yaml, Zeitleiste, generated-Ordnen) und quadratnotation-lesen mit Komponente NeumenLesen (Logik, Test, Beispiele)
- [x] Komponente Klaviatur und Seite kirchentonarten/kirchentonarten-stufen (kirchentonarten.yaml)
- [x] Datendatei kirchentonleitern.yaml (per Skript erzeugt, geprüft) und Seite kirchentonart-bestimmen mit generated-Übung (Muster 8)
- [x] Komponente Kirchentonleiter (bestimmen/schreiben, Logik, Test, Beispiele), Seiten kirchentonart-schreiben und choral-tonart-vermuten, Selbsteinschätzung Kapitel kirchentonarten
- [x] Kapitel weltliche-musik Teil 1: auffuehrungspraxis, instrumente-ma (gemeinfreie Bilder geprüft oder Tabelle), spielleute, vaganten-carmina-burana
- [x] Kapitel weltliche-musik Teil 2: minnesang, minne-topoi, barform (Palästinalied neu gesetzt), mehrstimmigkeit (mehrstimmigkeit.yaml, Organum-Notenbilder), Selbsteinschätzung
- [x] Kapitel renaissance: weltbild-wandel, menschenbild-wandel (Umschreibungen, keine Übersetzungen aus dem Material)
- [x] Kapitel analysetext: fachsprache, analysetext-aufbau, einleitung-schreiben (mit open-task), Selbsteinschätzung
- [x] Hörbeispiele: passende YouTube-Videos suchen, jede ID über oEmbed prüfen (Titel, Kanal), als video-Block in Abschnitt hoeren einfügen; keine Aufgabe hängt daran
- [x] Selbsteinschätzungen aller Kapitel außer grundlagen (Skill lernapps-explainer-self-assessment), wenn alle Seiten stehen
<!-- tasks: pages (12 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
