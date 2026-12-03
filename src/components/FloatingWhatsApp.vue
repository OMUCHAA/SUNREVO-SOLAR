<template>
  <Transition name="whatsapp">
    <a
      v-show="visible"
      :href="whatsappLink"
      target="_blank"
      rel="noopener noreferrer"
      class="group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1faa59] text-white shadow-lift transition hover:bg-[#168a47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 sm:bottom-6 sm:right-6"
      aria-label="Chat with SunRevo on WhatsApp"
    >
      <AppIcon name="whatsapp" :size="28" />
      <span
        class="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-ink-950 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
      >
        Chat on WhatsApp
      </span>
    </a>
  </Transition>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { SITE } from "../data/site";
import AppIcon from "./AppIcon.vue";

const visible = ref(false);

const whatsappLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello SunRevo, I would like to enquire about a solar solution.",
)}`;

let ticking = false;

function onScroll() {
  if (ticking) return;
  ticking = true;

  window.requestAnimationFrame(() => {
    visible.value = window.scrollY > 480;
    ticking = false;
  });
}

onMounted(() => {
  // Do not read layout during mount; the button starts hidden and appears on
  // the first scroll, which avoids a forced reflow in the initial render.
  window.addEventListener("scroll", onScroll, { passive: true });
});

onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<style scoped>
.whatsapp-enter-active,
.whatsapp-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.whatsapp-enter-from,
.whatsapp-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.96);
}
</style>
