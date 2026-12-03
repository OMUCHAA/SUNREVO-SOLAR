<template>
  <section
    class="relative isolate overflow-hidden bg-ink-950"
    :aria-labelledby="headingId"
  >
    <picture>
      <source
        type="image/avif"
        media="(max-width: 767px)"
        :srcset="mobileAvif"
      />
      <source media="(max-width: 767px)" :srcset="mobileSrc" />
      <source type="image/avif" :srcset="desktopAvif" />
      <img
        :src="imageSrc"
        :alt="imageAlt"
        width="1280"
        height="560"
        class="absolute inset-0 h-full w-full object-cover object-center"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : undefined"
        decoding="async"
      />
    </picture>
    <div
      class="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/80 to-ink-950/35"
      aria-hidden="true"
    />
    <div
      class="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/20"
      aria-hidden="true"
    />

    <div class="container-x relative py-14 sm:py-16 lg:py-24">
      <nav v-if="breadcrumbs?.length" aria-label="Breadcrumb">
        <ol class="flex flex-wrap items-center gap-2 text-xs text-ink-300">
          <li
            v-for="(crumb, index) in breadcrumbs"
            :key="crumb.path"
            class="flex items-center gap-2"
          >
            <RouterLink
              v-if="index < breadcrumbs.length - 1"
              :to="crumb.path"
              class="transition-colors hover:text-white"
            >
              {{ crumb.name }}
            </RouterLink>
            <span
              v-else
              class="text-solar-300"
              aria-current="page"
            >
              {{ crumb.name }}
            </span>
            <span
              v-if="index < breadcrumbs.length - 1"
              class="text-ink-500"
              aria-hidden="true"
            >
              /
            </span>
          </li>
        </ol>
      </nav>

      <div class="mt-8 max-w-4xl">
        <p v-if="eyebrow" class="eyebrow eyebrow-light">
          <span class="h-px w-7 bg-current opacity-60" aria-hidden="true" />
          {{ eyebrow }}
        </p>

        <h1
          :id="headingId"
          class="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white"
        >
          {{ title }}
        </h1>

        <p
          v-if="description"
          class="mt-5 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg"
        >
          {{ description }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { asset } from "../data/site";

const props = defineProps({
  eyebrow: { type: String, default: "" },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  image: { type: String, required: true },
  imageAlt: { type: String, default: "" },
  breadcrumbs: { type: Array, default: () => [] },
  priority: { type: Boolean, default: true },
  headingId: { type: String, default: "page-title" },
});

const imageSrc = computed(() => asset(props.image));
const mobileSrc = computed(() =>
  asset(props.image.replace(/\.webp$/, "-mobile.webp")),
);
const mobileAvif = computed(() =>
  asset(props.image.replace(/\.webp$/, "-mobile.avif")),
);
const desktopAvif = computed(() =>
  asset(props.image.replace(/\.webp$/, ".avif")),
);
</script>
