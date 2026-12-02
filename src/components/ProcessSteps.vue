<template>
  <ol class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
    <li
      v-for="(step, index) in PROCESS"
      :key="step.step"
      v-reveal="index * 80"
      class="relative"
    >
      <div
        v-if="index < PROCESS.length - 1"
        class="absolute left-[3.25rem] top-6 hidden h-px w-[calc(100%-3.5rem)] bg-ink-200 lg:block"
        aria-hidden="true"
      />

      <div class="relative flex items-center gap-3">
        <span
          class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-solar-300"
          aria-hidden="true"
        >
          <AppIcon :name="step.icon" :size="21" />
        </span>
        <span class="font-display text-xs font-bold tracking-[0.22em] text-solar-700">
          {{ step.step }}
        </span>
      </div>

      <h3 class="mt-5 text-lg font-semibold text-ink-950">{{ step.title }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-ink-600">
        {{ step.description }}
      </p>
    </li>
  </ol>
</template>

<script setup>
import { PROCESS } from "../data/site";
import AppIcon from "./AppIcon.vue";
</script>
