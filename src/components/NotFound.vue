<template>
  <section class="bg-white">
    <div class="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span
        class="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-solar-50 text-solar-700"
        aria-hidden="true"
      >
        <AppIcon name="sun" :size="30" />
      </span>

      <p class="mt-6 font-display text-sm font-bold uppercase tracking-[0.22em] text-solar-700">
        Error 404
      </p>

      <h1 class="display-1 mt-3">Page not found.</h1>

      <p class="lead mt-4 max-w-xl">
        The page you are looking for may have moved or no longer exists. Use the
        links below to get back to the right place.
      </p>

      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <RouterLink to="/" class="btn btn-primary">
          Back to home
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
        <RouterLink to="/services" class="btn btn-outline">
          Explore services
        </RouterLink>
        <RouterLink to="/contact" class="btn btn-outline">
          Contact us
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useNoindex } from "../composables/useSeo";
import AppIcon from "./AppIcon.vue";

useNoindex();
</script>
