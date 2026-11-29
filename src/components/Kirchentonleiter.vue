<script setup lang="ts">
// A church-mode scale of eight notes in the treble clef, for the task of the number seed. With modus "bestimmen" the
// notes carry their accidentals and the learner chooses first name (finalis) and last name (mode); with "schreiben"
// the learner taps each note's button to set no accidental, ♯ or ♭. Logic in Kirchentonleiter.ts; it emits the answer
// once it is complete (bestimmen) or at each change (schreiben); the explainer draws "Prüfen" and the feedback.
import { computed, ref } from "vue";
import { aufgabeText, generate, toene } from "./Kirchentonleiter.ts";
import { STAMMTOENE, tonname } from "./Tonarten.ts";

const props = defineProps<{
  modus: "bestimmen" | "schreiben";
  /** The task, with {finalis} and {name} for "schreiben". */
  task: string;
  /** Label of the first choice (bestimmen). */
  grundton: string;
  /** Label of the second choice (bestimmen). */
  kirchentonart: string;
  /** The empty choice. */
  leer: string;
  /** Name of a note's button for screen readers (schreiben), with {n} for its number and {ton} for its name now. */
  note: string;
  /** Text alternative of the staff (what it shows, never the answer). */
  bild: string;
  /** The mode names in the order of the steps I–VI. */
  namen: string[];
  /** The tone names to choose from (bestimmen). */
  grundtoene: string[];
  /** The app's message for each typical mistake, in the order of about.mistakes. */
  mistakes: string[];
  /** The message for any other wrong answer, with {n} for the number of wrong accidentals (schreiben). */
  falsch: string;
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ finalis: string; name: string } | number[] | undefined] }>();

const current = computed(() => generate(props.seed, props));
const leiter = computed(() => toene(current.value));
const vz = ref<number[]>(leiter.value.map(() => 0));
const finalis = ref("");
const name = ref("");

function waehle(): void {
  emit("answer", finalis.value !== "" && name.value !== "" ? { finalis: finalis.value, name: name.value } : undefined);
}

function wechsle(i: number): void {
  const jetzt = vz.value[i] ?? 0;
  vz.value[i] = jetzt === 0 ? 1 : jetzt === 1 ? -1 : 0;
  emit("answer", [...vz.value]);
}

// drawing: five lines 10 apart, bottom line e' = step 0; the finalis lies between c' and h'
const OBEN = 36;
const UNTEN = OBEN + 56;
const yVon = (s: number): number => UNTEN - s * 7;
const noten = computed(() =>
  leiter.value.map((t, i) => {
    const s =
      STAMMTOENE.indexOf(t.stamm) -
      2 +
      (i > 0 && STAMMTOENE.indexOf(t.stamm) <= STAMMTOENE.indexOf(leiter.value[0]?.stamm ?? "c") ? 7 : 0);
    const zeigen = props.modus === "bestimmen" ? t.vz : (vz.value[i] ?? 0);
    return { x: 70 + i * 32, y: yVon(s), s, vz: zeigen };
  }),
);
const hilfslinien = (s: number): number[] => {
  const liste: number[] = [];
  for (let h = -2; h >= s; h -= 2) liste.push(yVon(h));
  for (let h = 10; h <= s; h += 2) liste.push(yVon(h));
  return liste;
};
const knopfName = (i: number): string => {
  const t = leiter.value[i];
  const ton = tonname({ stamm: t?.stamm ?? "c", vz: vz.value[i] ?? 0 });
  return props.note.replace("{n}", String(i + 1)).replace("{ton}", ton);
};
// the clef is drawn for lines 10 apart (top line at OBEN0) and scaled by 1.4 to lines 14 apart
const OBEN0 = OBEN / 1.4;
const UNTEN0 = OBEN0 + 40;
const g = UNTEN0 - 10;
const schluessel = [
  `M19 ${UNTEN0 + 14}`,
  `C16 ${UNTEN0 + 19} 24 ${UNTEN0 + 22} 26 ${UNTEN0 + 15}`,
  `L28 ${OBEN0 - 14}`,
  `C28.5 ${OBEN0 - 22} 36 ${OBEN0 - 22} 33 ${OBEN0 - 12}`,
  `C30 ${OBEN0 - 3} 16 ${OBEN0 + 8} 16 ${g - 6}`,
  `C16 ${g + 6} 28 ${g + 10} 33 ${g + 3}`,
  `C37 ${g - 3} 32 ${g - 11} 25 ${g - 9}`,
  `C20 ${g - 7} 21 ${g + 1} 25 ${g + 1}`,
].join(" ");
</script>

<template>
  <div class="kirchentonleiter">
    <p>{{ aufgabeText(current, props) }}</p>
    <svg class="ktl-bild" viewBox="0 0 316 160" role="img" :aria-label="bild">
      <line
        v-for="i in 5"
        :key="i"
        x1="6"
        x2="310"
        :y1="OBEN + (i - 1) * 14"
        :y2="OBEN + (i - 1) * 14"
        class="ktl-linie"
      />
      <g transform="translate(-8 0) scale(1.4)">
        <path :d="schluessel" class="ktl-schluessel" />
        <circle cx="19" :cy="UNTEN0 + 14" r="2.6" class="ktl-voll" />
      </g>
      <g v-for="(n, i) in noten" :key="i">
        <line
          v-for="(hy, j) in hilfslinien(n.s)"
          :key="j"
          :x1="n.x - 12"
          :x2="n.x + 12"
          :y1="hy"
          :y2="hy"
          class="ktl-linie"
        />
        <g v-if="n.vz === 1" class="ktl-strich">
          <path :d="`M${n.x - 19} ${n.y - 11} V${n.y + 11} M${n.x - 14} ${n.y - 12} V${n.y + 10}`" />
          <path
            :d="`M${n.x - 23} ${n.y - 3} L${n.x - 10} ${n.y - 6} M${n.x - 23} ${n.y + 5} L${n.x - 10} ${n.y + 2}`"
            class="ktl-dick"
          />
        </g>
        <path
          v-if="n.vz === -1"
          :d="`M${n.x - 20} ${n.y - 16} V${n.y + 5} C${n.x - 11} ${n.y} ${n.x - 10} ${n.y - 8} ${n.x - 20} ${n.y - 4}`"
          class="ktl-be"
        />
        <ellipse :cx="n.x" :cy="n.y" rx="7.6" ry="5.6" :transform="`rotate(-20 ${n.x} ${n.y})`" class="ktl-voll" />
      </g>
    </svg>
    <div v-if="modus === 'bestimmen'" class="ktl-wahl">
      <label>
        {{ grundton }}
        <select v-model="finalis" @change="waehle">
          <option value="">{{ leer }}</option>
          <option v-for="t in grundtoene" :key="t" :value="t">{{ t }}</option>
        </select>
      </label>
      <label>
        {{ kirchentonart }}
        <select v-model="name" @change="waehle">
          <option value="">{{ leer }}</option>
          <option v-for="n in namen" :key="n" :value="n">{{ n }}</option>
        </select>
      </label>
    </div>
    <div v-else class="ktl-knoepfe">
      <button v-for="(t, i) in leiter" :key="i" type="button" :aria-label="knopfName(i)" @click="wechsle(i)">
        {{ tonname({ stamm: t.stamm, vz: vz[i] ?? 0 }) }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.ktl-bild {
  display: block;
  width: 100%;
  max-width: 34rem;
  color: var(--page-text);
}

.ktl-linie {
  stroke: currentColor;
  stroke-width: 1;
}

.ktl-schluessel {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
}

.ktl-voll {
  fill: currentColor;
}

.ktl-strich path {
  stroke: currentColor;
  stroke-width: 1.2;
  fill: none;
}

.ktl-strich .ktl-dick {
  stroke-width: 2.4;
}

.ktl-be {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
}

.ktl-wahl,
.ktl-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-top: 0.5rem;
}

.ktl-wahl label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ktl-wahl select {
  min-height: 44px;
}

.ktl-knoepfe {
  gap: 0.5rem;
}

.ktl-knoepfe button {
  min-width: 44px;
  min-height: 44px;
  border: 2px solid var(--page-accent);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
}
</style>
