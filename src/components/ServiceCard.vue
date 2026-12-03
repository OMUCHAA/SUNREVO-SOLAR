<template>
  <article
    class="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-ink-200 hover:shadow-lift group-focus-within:ring-2 group-focus-within:ring-solar-500 group-focus-within:ring-offset-2"
  >
    <div class="relative aspect-[8/5] overflow-hidden bg-ink-100">
      <img
        :src="asset(service.image)"
        :srcset="`${asset(service.imageSmall)} 400w, ${asset(service.image)} 800w`"
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
        :alt="service.alt"
        width="800"
        height="500"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
      />
      <span
        class="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-solar-700 shadow-soft ring-1 ring-ink-100"
        aria-hidden="true"
      >
        <AppIcon :name="service.icon" :size="21" />
      </span>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-lg font-semibold leading-snug text-ink-950">
        <RouterLink
          :to="{ path: '/services', hash: `#${service.id}` }"
          class="after:absolute after:inset-0 focus:outline-none"
        >
          {{ service.title }}
        </RouterLink>
      </h3>

      <p class="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-600">
        {{ service.description }}
      </p>

      <span class="link-arrow mt-5 text-solar-700" aria-hidden="true">
        Explore service
        <AppIcon name="arrow-right" :size="16" />
      </span>
    </div>
  </article>
</template>

<script setup>
import { asset } from "../data/site";
import AppIcon from "./AppIcon.vue";

defineProps({
  service: { type: Object, required: true },
});
</script>
