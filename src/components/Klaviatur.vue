<script setup lang="ts">
// A keyboard from c' to a'' on which the learner chooses a step of the C major scale (I–VI). It marks the eight white
// keys of that church mode and shows below them where the whole steps (1) and half steps (½) lie. No exercise: it
// shows; the page asks.
import { computed, ref } from "vue";

const props = defineProps<{
  /** The six modes, from src/data/kirchentonarten.yaml. */
  modi: { roemisch: string; name: string; grundton: string; halbton1: number; halbton2: number }[];
  /** The label above the buttons. */
  frage: string;
  /** The sentence below, with {name}, {grundton}, {a} and {b} (half step after tone a and after tone b). */
  satz: string;
}>();

const WEISS = ["c", "d", "e", "f", "g", "a", "h", "c", "d", "e", "f", "g", "a"];
const SCHWARZ_NACH = new Set([0, 1, 3, 4, 5, 7, 8, 10, 11]); // black key after these white keys
const B = 24; // width of a white key
const H = 96;

const gewaehlt = ref(1);
const modus = computed(() => props.modi[gewaehlt.value]);
const start = computed(() => WEISS.indexOf(modus.value?.grundton ?? "d"));
const markiert = computed(() => new Set(Array.from({ length: 8 }, (_, i) => start.value + i)));
const schritte = computed(() =>
  Array.from({ length: 7 }, (_, i) => {
    const m = modus.value;
    const halb = m !== undefined && (i + 1 === m.halbton1 || i + 1 === m.halbton2);
    return { x: (start.value + i + 1) * B, halb };
  }),
);
const text = computed(() => {
  const m = modus.value;
  if (m === undefined) return "";
  return props.satz
    .replace("{name}", m.name)
    .replace("{grundton}", m.grundton)
    .replace("{a}", String(m.halbton1))
    .replace("{b}", String(m.halbton2));
});
</script>

<template>
  <div class="klaviatur">
    <p :id="'klaviatur-frage'">{{ frage }}</p>
    <div class="klaviatur-knoepfe" role="group" aria-labelledby="klaviatur-frage">
      <button
        v-for="(m, i) in modi"
        :key="m.roemisch"
        type="button"
        :aria-pressed="gewaehlt === i"
        @click="gewaehlt = i"
      >
        {{ m.roemisch }} · {{ m.grundton }}
      </button>
    </div>
    <svg class="klaviatur-bild" :viewBox="`0 0 ${WEISS.length * B + 2} ${H + 34}`" role="img" :aria-label="text">
      <g v-for="(name, i) in WEISS" :key="`w${i}`">
        <rect
          :x="i * B + 1"
          y="1"
          :width="B"
          :height="H"
          class="klaviatur-weiss"
          :class="{ 'klaviatur-an': markiert.has(i) }"
        />
        <circle v-if="markiert.has(i)" :cx="i * B + 1 + B / 2" :cy="H - 30" r="4" class="klaviatur-punkt" />
        <text :x="i * B + 1 + B / 2" :y="H - 8" text-anchor="middle" class="klaviatur-name">{{ name }}</text>
      </g>
      <template v-for="(_, i) in WEISS" :key="`s${i}`">
        <rect
          v-if="SCHWARZ_NACH.has(i) && i < WEISS.length - 1"
          :x="(i + 1) * B + 1 - 7"
          y="1"
          width="14"
          :height="H * 0.58"
          class="klaviatur-schwarz"
        />
      </template>
      <g v-for="(s, i) in schritte" :key="`t${i}`">
        <rect v-if="s.halb" :x="s.x + 1 - 11" :y="H + 8" width="22" height="22" rx="4" class="klaviatur-halb" />
        <text
          :x="s.x + 1"
          :y="H + 25"
          text-anchor="middle"
          class="klaviatur-schritt"
          :class="{ 'klaviatur-fett': s.halb }"
        >
          {{ s.halb ? "½" : "1" }}
        </text>
      </g>
    </svg>
    <p aria-live="polite">{{ text }}</p>
  </div>
</template>

<style scoped>
.klaviatur-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.klaviatur-knoepfe button {
  min-height: 44px;
  min-width: 4rem;
  border: 2px solid var(--page-accent);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
}

.klaviatur-knoepfe button[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  font-weight: bold;
}

.klaviatur-bild {
  display: block;
  width: 100%;
  max-width: 34rem;
  margin-top: 0.75rem;
}

.klaviatur-weiss {
  fill: #ffffff;
  stroke: #1b1b1b;
  stroke-width: 1;
}

.klaviatur-an {
  fill: #ffe9a8;
}

.klaviatur-punkt {
  fill: #1b1b1b;
}

.klaviatur-schwarz {
  fill: #1b1b1b;
}

.klaviatur-name {
  font-size: 11px;
  fill: #1b1b1b;
}

.klaviatur-schritt {
  font-size: 13px;
  fill: var(--page-text);
}

.klaviatur-fett {
  font-weight: bold;
  fill: #1b1b1b;
}

.klaviatur-halb {
  fill: #d9d9d9;
}
</style>
