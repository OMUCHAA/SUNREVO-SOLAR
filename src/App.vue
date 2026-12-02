<template>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <div class="flex min-h-screen flex-col">
    <SiteHeader />

    <main id="main-content" class="flex-1" tabindex="-1">
      <RouterView />
    </main>

    <SiteFooter />
  </div>

  <FloatingWhatsApp />
</template>

<script setup>
import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
import FloatingWhatsApp from "./components/FloatingWhatsApp.vue";
</script>
