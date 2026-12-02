<template>
  <div class="divide-y divide-ink-100 border-y border-ink-100">
    <details
      v-for="faq in items"
      :key="faq.question"
      class="group py-5"
    >
      <summary
        class="flex cursor-pointer list-none items-start justify-between gap-6 text-left marker:hidden [&::-webkit-details-marker]:hidden"
      >
        <h3 class="text-base font-semibold leading-snug text-ink-950 transition-colors group-hover:text-solar-700">
          {{ faq.question }}
        </h3>
        <span
          class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition duration-300 group-open:rotate-180 group-open:border-solar-300 group-open:text-solar-700"
          aria-hidden="true"
        >
          <AppIcon name="chevron-down" :size="17" />
        </span>
      </summary>

      <p class="mt-3 max-w-3xl pr-10 text-sm leading-relaxed text-ink-600">
        {{ faq.answer }}
      </p>
    </details>
  </div>
</template>

<script setup>
import { FAQS } from "../data/site";
import AppIcon from "./AppIcon.vue";

defineProps({
  items: { type: Array, default: () => FAQS },
});
</script>
