<script setup lang="ts">
// One neume of the square notation on four lines with a C or F clef, for the task of the number seed. The learner
// chooses the letter name of each tone. Logic in NeumenLesen.ts. It emits the answer (the names in order) once every
// tone has a name, else undefined; the explainer draws "Prüfen" and gives the feedback.
import { computed, ref } from "vue";
import { LETTERS, generate } from "./NeumenLesen.ts";

const props = defineProps<{
  /** The task above the staff. */
  task: string;
  /** The label of each choice, with {n} for the number of the tone. */
  tone: string;
  /** The empty choice. */
  empty: string;
  /** The text alternative of the staff (what it shows, not the answer). */
  picture: string;
  /** The app's message for each typical mistake, in the order of about.mistakes. */
  mistakes: string[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [string[] | undefined] }>();

const current = computed(() => generate(props.seed, props));
const chosen = ref<string[]>(current.value.places.map(() => ""));

function choose(index: number, value: string): void {
  chosen.value[index] = value;
  emit("answer", chosen.value.every((v) => v !== "") ? [...chosen.value] : undefined);
}

// drawing: four lines 14 apart, place 0 = first (bottom) line
const GAP = 14;
const TOP = 30;
const bottom = TOP + 3 * GAP;
const y = (place: number): number => bottom - (place * GAP) / 2;
const S = 11; // size of a square note

interface Shape {
  kind: "square" | "rhomb" | "line" | "slant";
  x: number;
  y: number;
  x2?: number;
  y2?: number;
}

const shapes = computed<Shape[]>(() => {
  const t = current.value;
  const p = t.places;
  const at = (i: number): number => y(p[i] ?? 0);
  const x0 = 70;
  const list: Shape[] = [];
  const stemRight = (x: number, yy: number): void => {
    list.push({ kind: "line", x: x + S / 2, y: yy, x2: x + S / 2, y2: yy + 26 });
  };
  const join = (x: number, y1: number, y2: number): void => {
    list.push({ kind: "line", x, y: y1, x2: x, y2 });
  };
  switch (t.neume) {
    case "punctum":
      list.push({ kind: "square", x: x0, y: at(0) });
      break;
    case "virga":
      list.push({ kind: "square", x: x0, y: at(0) });
      stemRight(x0, at(0));
      break;
    case "pes":
      list.push({ kind: "square", x: x0, y: at(0) }, { kind: "square", x: x0, y: at(1) });
      join(x0 + S / 2, at(0), at(1));
      break;
    case "clivis":
      list.push({ kind: "line", x: x0 - S / 2, y: at(0), x2: x0 - S / 2, y2: at(0) + 26 });
      list.push({ kind: "square", x: x0, y: at(0) }, { kind: "square", x: x0 + S, y: at(1) });
      join(x0 + S / 2, at(0), at(1));
      break;
    case "torculus":
      list.push(
        { kind: "square", x: x0, y: at(0) },
        { kind: "square", x: x0 + S, y: at(1) },
        { kind: "square", x: x0 + 2 * S, y: at(2) },
      );
      join(x0 + S / 2, at(0), at(1));
      join(x0 + S * 1.5, at(1), at(2));
      break;
    case "porrectus":
      list.push({ kind: "line", x: x0 - S / 2, y: at(0), x2: x0 - S / 2, y2: at(0) + 26 });
      list.push({ kind: "slant", x: x0 - S / 2, y: at(0), x2: x0 + 2 * S, y2: at(1) });
      list.push({ kind: "square", x: x0 + 2 * S, y: at(2) });
      join(x0 + 2.5 * S, at(1), at(2));
      break;
    case "climacus":
      list.push({ kind: "square", x: x0, y: at(0) });
      stemRight(x0, at(0));
      list.push({ kind: "rhomb", x: x0 + 1.4 * S, y: at(1) }, { kind: "rhomb", x: x0 + 2.6 * S, y: at(2) });
      break;
    case "scandicus":
      list.push(
        { kind: "square", x: x0, y: at(0) },
        { kind: "square", x: x0 + 1.4 * S, y: at(1) },
        { kind: "square", x: x0 + 2.8 * S, y: at(2) },
      );
      stemRight(x0 + 2.8 * S, at(2));
      break;
  }
  return list;
});

const clefY = computed(() => y((current.value.line - 1) * 2));
</script>

<template>
  <div class="neumen-lesen">
    <p>{{ task }}</p>
    <svg class="neumen-lesen-bild" viewBox="0 0 170 110" role="img" :aria-label="picture">
      <line
        v-for="i in 4"
        :key="i"
        x1="8"
        :x2="162"
        :y1="TOP + (i - 1) * GAP"
        :y2="TOP + (i - 1) * GAP"
        class="nl-linie"
      />
      <!-- C clef: a bracket whose two arms enclose the line of c; F clef: the same with a note before it -->
      <g class="nl-zeichen">
        <rect x="24" :y="clefY - 9" width="4" height="18" />
        <rect x="28" :y="clefY - 9" width="7" height="6" />
        <rect x="28" :y="clefY + 3" width="7" height="6" />
        <rect v-if="current.clef === 'f'" x="12" :y="clefY - 4" width="8" height="8" />
        <line v-if="current.clef === 'f'" x1="19" :y1="clefY" x2="19" :y2="clefY + 18" class="nl-hals" />
      </g>
      <g class="nl-zeichen">
        <template v-for="(s, i) in shapes" :key="i">
          <rect v-if="s.kind === 'square'" :x="s.x - S / 2" :y="s.y - S / 2" :width="S" :height="S" />
          <polygon
            v-else-if="s.kind === 'rhomb'"
            :points="`${s.x},${s.y - 6} ${s.x + 6},${s.y} ${s.x},${s.y + 6} ${s.x - 6},${s.y}`"
          />
          <polygon
            v-else-if="s.kind === 'slant'"
            :points="`${s.x},${s.y - 5} ${s.x2},${(s.y2 ?? 0) - 5} ${s.x2},${(s.y2 ?? 0) + 5} ${s.x},${s.y + 5}`"
          />
          <line v-else :x1="s.x" :y1="s.y" :x2="s.x2" :y2="s.y2" class="nl-hals" />
        </template>
      </g>
    </svg>
    <div class="neumen-lesen-wahl">
      <label v-for="(_, i) in current.places" :key="i">
        {{ tone.replace("{n}", String(i + 1)) }}
        <select :value="chosen[i]" @change="choose(i, ($event.target as HTMLSelectElement).value)">
          <option value="">{{ empty }}</option>
          <option v-for="l in LETTERS" :key="l" :value="l">{{ l }}</option>
        </select>
      </label>
    </div>
  </div>
</template>

<style scoped>
.neumen-lesen-bild {
  display: block;
  width: 100%;
  max-width: 26rem;
  color: var(--page-text);
}

.nl-linie {
  stroke: currentColor;
  stroke-width: 1.2;
}

.nl-zeichen {
  fill: currentColor;
}

.nl-hals {
  stroke: currentColor;
  stroke-width: 1.6;
}

.neumen-lesen-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-top: 0.5rem;
}

.neumen-lesen-wahl label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.neumen-lesen-wahl select {
  min-height: 44px;
  min-width: 4rem;
}
</style>
