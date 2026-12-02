<template>
  <ul class="grid gap-5 sm:grid-cols-2" :class="columnsClass">
    <li
      v-for="(value, index) in values"
      :key="value.title"
      v-reveal="index * 60"
      class="rounded-xl border p-6 transition duration-300"
      :class="
        light
          ? 'border-white/10 bg-white/[0.04] hover:border-solar-400/50 hover:bg-white/[0.07]'
          : 'border-ink-100 bg-white hover:border-solar-300 hover:shadow-soft'
      "
    >
      <span
        class="inline-flex h-10 w-10 items-center justify-center rounded-lg"
        :class="
          light
            ? 'bg-solar-400/15 text-solar-300'
            : 'bg-solar-50 text-solar-700'
        "
        aria-hidden="true"
      >
        <AppIcon :name="value.icon" :size="20" />
      </span>

      <h3
        class="mt-4 text-base font-semibold"
        :class="light ? 'text-white' : 'text-ink-950'"
      >
        {{ value.title }}
      </h3>

      <p
        class="mt-2 text-sm leading-relaxed"
        :class="light ? 'text-ink-300' : 'text-ink-600'"
      >
        {{ value.description }}
      </p>
    </li>
  </ul>
</template>

<script setup>
import { computed } from "vue";
import { VALUES } from "../data/site";
import AppIcon from "./AppIcon.vue";

const props = defineProps({
  values: { type: Array, default: () => VALUES },
  light: { type: Boolean, default: false },
  columns: { type: Number, default: 3 },
});

const columnsClass = computed(() =>
  props.columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3",
);
</script>
