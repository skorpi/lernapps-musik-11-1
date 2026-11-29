import { expect, test } from "vite-plus/test";
import { NEUMEN, check, describe, generate, letter, mistakes, reason, solution, wrong } from "./NeumenLesen.ts";

const props = {
  task: "Bestimme die Töne der Neume.",
  mistakes: ["Schlüssel verwechselt.", "Umgekehrte Reihenfolge."],
};

test("the clef sets c or f on its line", () => {
  expect(letter("c", 3, 4)).toBe("c");
  expect(letter("c", 3, 5)).toBe("d");
  expect(letter("c", 3, 3)).toBe("h");
  expect(letter("c", 4, 6)).toBe("c");
  expect(letter("c", 4, 0)).toBe("d");
  expect(letter("f", 3, 4)).toBe("f");
  expect(letter("f", 3, 2)).toBe("d");
  expect(letter("f", 4, 7)).toBe("g");
});

test("each seed gives a valid task; the solution passes, the mistakes fail", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(task.places.every((p) => p >= -1 && p <= 7)).toBe(true);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const m of mistakes(task)) if (m !== undefined) expect(check(task, m)).toBe(false);
    expect(generate(seed, props)).toEqual(task);
  }
});

test("the first eight tasks show each neume once", () => {
  expect(Array.from({ length: 8 }, (_, i) => generate(i + 1).neume)).toEqual([...NEUMEN]);
});

test("the shapes keep their direction", () => {
  for (let seed = 1; seed <= 300; seed++) {
    const { neume, places } = generate(seed);
    const [a = 0, b = 0, c = 0] = places;
    if (neume === "pes") expect(b).toBeGreaterThan(a);
    if (neume === "clivis") expect(b).toBeLessThan(a);
    if (neume === "torculus") expect(b > a && b > c).toBe(true);
    if (neume === "porrectus") expect(b < a && b < c).toBe(true);
    if (neume === "climacus") expect(a > b && b > c).toBe(true);
    if (neume === "scandicus") expect(a < b && b < c).toBe(true);
  }
});

test("reason names the typical mistake; an incomplete or other answer gets none", () => {
  const task = { clef: "c" as const, line: 3, neume: "pes" as const, places: [2, 4] };
  expect(solution(task)).toEqual(["a", "c"]);
  expect(reason(task, ["d", "f"], props)).toBe("Schlüssel verwechselt.");
  expect(reason(task, ["c", "a"], props)).toBe("Umgekehrte Reihenfolge.");
  expect(reason(task, ["g", "h"], props)).toBeUndefined();
  expect(describe(task, props, "de")).toEqual({
    task: "Bestimme die Töne der Neume. Im Bild: C-Schlüssel auf der 3. Linie, ein Pes (1. Ton auf der 2. Linie, 2. Ton auf der 3. Linie).",
    solution: "a – c",
  });
});

test("a single tone has no reversed mistake", () => {
  const task = { clef: "c" as const, line: 4, neume: "punctum" as const, places: [3] };
  expect(mistakes(task)[1]).toBeUndefined();
});
