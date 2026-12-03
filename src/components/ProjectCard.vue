<template>
  <article
    class="group relative overflow-hidden rounded-2xl bg-ink-950 shadow-soft"
  >
    <img
      :src="asset(project.image)"
      :srcset="`${asset(project.imageSmall)} 400w, ${asset(project.image)} 800w`"
      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
      :alt="project.alt"
      width="800"
      height="600"
      loading="lazy"
      decoding="async"
      class="aspect-[4/3] w-full object-cover opacity-95 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
    />
    <div
      class="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent"
      aria-hidden="true"
    />

    <div class="absolute inset-x-0 bottom-0 p-5 sm:p-6">
      <p class="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-solar-300">
        {{ project.category }}
      </p>
      <h3 class="mt-2 text-lg font-semibold leading-snug text-white sm:text-xl">
        {{ project.title }}
      </h3>
    </div>
  </article>
</template>

<script setup>
import { asset } from "../data/site";

defineProps({
  project: { type: Object, required: true },
});
</script>
