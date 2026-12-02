<template>
  <ul
    class="grid grid-cols-1 gap-x-6 gap-y-3 min-[380px]:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:justify-between"
  >
    <li
      v-for="item in TRUST"
      :key="item.label"
      class="flex items-center gap-2.5 text-xs font-semibold"
      :class="light ? 'text-ink-200' : 'text-ink-700'"
    >
      <AppIcon
        :name="item.icon"
        :size="17"
        class="shrink-0"
        :class="light ? 'text-solar-300' : 'text-solar-700'"
      />
      {{ item.label }}
    </li>
  </ul>
</template>

<script setup>
import { TRUST } from "../data/site";
import AppIcon from "./AppIcon.vue";

defineProps({
  light: { type: Boolean, default: false },
});
</script>
