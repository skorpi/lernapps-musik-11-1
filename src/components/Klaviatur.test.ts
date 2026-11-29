import { expect, test } from "vite-plus/test";
import { MODI, STAMMTOENE } from "./Tonarten.ts";

// The keyboard shows the modes of src/data/kirchentonarten.yaml, which scripts/kirchentonleitern.ts writes from MODI.
// Their half steps must agree with the white keys: a half step lies only between e–f and h–c.
test("the half steps of the modes lie between e–f and h–c", () => {
  expect(MODI).toHaveLength(6);
  for (const modus of MODI) {
    const start = modus.stufe - 1;
    const halb: number[] = [];
    for (let i = 0; i < 7; i++) {
      const ton = STAMMTOENE[(start + i) % 7];
      if (ton === "e" || ton === "h") halb.push(i + 1);
    }
    expect(halb).toEqual(modus.halbtoene);
  }
});
