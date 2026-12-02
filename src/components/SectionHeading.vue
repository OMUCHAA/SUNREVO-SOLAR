<template>
  <div :class="[align === 'center' ? 'mx-auto text-center' : '', maxWidth]">
    <p v-if="eyebrow" class="eyebrow" :class="{ 'eyebrow-light': light }">
      <span class="h-px w-7 bg-current opacity-60" aria-hidden="true" />
      {{ eyebrow }}
    </p>

    <component
      :is="as"
      :id="headingId"
      class="display-2 mt-4"
      :class="light ? 'text-white' : ''"
    >
      {{ title }}
    </component>

    <p
      v-if="description"
      class="lead mt-5"
      :class="[light ? 'text-ink-300' : 'text-ink-600', align === 'center' ? 'mx-auto' : '']"
    >
      {{ description }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: "" },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  align: { type: String, default: "left" },
  light: { type: Boolean, default: false },
  as: { type: String, default: "h2" },
  headingId: { type: String, default: undefined },
  maxWidth: { type: String, default: "max-w-3xl" },
});
</script>
