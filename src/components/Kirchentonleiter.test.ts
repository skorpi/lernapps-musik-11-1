import { expect, test } from "vite-plus/test";
import {
  check,
  describe,
  finalisName,
  generate,
  mistakes,
  modusName,
  reason,
  solution,
  toene,
  wrong,
} from "./Kirchentonleiter.ts";
import { DURTONARTEN, halbtonzahl, MODI } from "./Tonarten.ts";

const bestimmen = {
  modus: "bestimmen" as const,
  task: "Bestimme die Kirchentonleiter.",
  mistakes: ["plus", "minus", "dur"],
};
const schreiben = {
  modus: "schreiben" as const,
  task: "Schreibe {finalis}-{name}.",
  mistakes: ["ohne", "falsche Dur"],
};

test("each task has the half steps of its mode", () => {
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed);
    const t = toene(task);
    const modus = MODI[task.stufe - 1];
    const halb: number[] = [];
    for (let i = 0; i < 7; i++) {
      const a = t[i];
      const b = t[i + 1];
      if (a === undefined || b === undefined) continue;
      if ((((halbtonzahl(b) - halbtonzahl(a)) % 12) + 12) % 12 === 1) halb.push(i + 1);
    }
    expect(halb).toEqual(modus?.halbtoene);
    expect(t[0]).toEqual(t[7]);
  }
});

test("the solution passes, the wrong answer and each mistake fail, in both kinds", () => {
  for (let seed = 1; seed <= 200; seed++) {
    for (const props of [bestimmen, schreiben]) {
      const task = generate(seed, props);
      expect(check(task, solution(task, props))).toBe(true);
      expect(check(task, wrong(task, props))).toBe(false);
      const ms = mistakes(task, props);
      expect(ms).toHaveLength(3);
      for (const m of ms) if (m !== undefined) expect(check(task, m)).toBe(false);
    }
  }
});

test("the examples of the material: G-Phrygisch in Es-Dur, Es-Lydisch in B-Dur", () => {
  const es = DURTONARTEN.findIndex((d) => d.vorzeichen === -3);
  const b = DURTONARTEN.findIndex((d) => d.vorzeichen === -2);
  const gPhrygisch = { dur: es, stufe: 3 };
  expect(finalisName(gPhrygisch)).toBe("G");
  expect(modusName(gPhrygisch)).toBe("Phrygisch");
  const esLydisch = { dur: b, stufe: 4 };
  expect(solution(esLydisch, schreiben)).toEqual([-1, 0, 0, 0, -1, 0, 0, -1]);
  // H-Dur instead of B-Dur: the typical mistake of the material
  expect(reason(esLydisch, [0, 1, 1, 1, 0, 1, 1, 0], schreiben)).toBe("falsche Dur");
  expect(reason(esLydisch, [0, 0, 0, 0, 0, 0, 0, 0], schreiben)).toBe("ohne");
  expect(reason(gPhrygisch, { finalis: "G", name: "Lydisch" }, bestimmen)).toBe("plus");
  expect(reason(gPhrygisch, { finalis: "G", name: "Dorisch" }, bestimmen)).toBe("minus");
  expect(reason(gPhrygisch, { finalis: "Es", name: "Phrygisch" }, bestimmen)).toBe("dur");
  expect(describe(esLydisch, schreiben, "de").solution).toBe("es – f – g – a – b – c – d – es (Vorzeichen von B-Dur)");
});

test("any other wrong answer gets the general message with the number of wrong notes", () => {
  const props = { ...schreiben, falsch: "Bei {n} Noten falsch." };
  const b = DURTONARTEN.findIndex((d) => d.vorzeichen === -2);
  const esLydisch = { dur: b, stufe: 4 };
  expect(reason(esLydisch, [-1, 0, 0, 1, -1, 0, 0, -1], props)).toBe("Bei 1 Noten falsch.");
});
