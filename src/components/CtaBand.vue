<template>
  <section
    class="relative isolate overflow-hidden bg-ink-950"
    :aria-labelledby="headingId"
  >
    <img
      :src="asset(image)"
      :srcset="`${asset(imageSmall)} 800w, ${asset(image)} 1600w`"
      sizes="100vw"
      alt=""
      width="1600"
      height="700"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 h-full w-full object-cover object-center opacity-60"
    />
    <div class="absolute inset-0 bg-ink-950/85" aria-hidden="true" />
    <div
      class="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/70 to-ink-950/40"
      aria-hidden="true"
    />

    <div class="container-x relative py-14 sm:py-16 lg:py-20">
      <div class="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div v-reveal>
          <p class="eyebrow eyebrow-light">
            <span class="h-px w-7 bg-current opacity-60" aria-hidden="true" />
            {{ eyebrow }}
          </p>

          <h2
            :id="headingId"
            class="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
          >
            {{ title }}
          </h2>

          <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-200">
            {{ description }}
          </p>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <RouterLink :to="primaryTo" class="btn btn-primary">
              {{ primaryLabel }}
              <AppIcon name="arrow-right" :size="16" />
            </RouterLink>
            <a :href="SITE.phoneHref" class="btn btn-ghost-light">
              <AppIcon name="phone" :size="17" />
              {{ SITE.phoneDisplay }}
            </a>
          </div>
        </div>

        <div
          v-reveal="80"
          class="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-7"
        >
          <h3 class="text-lg font-semibold text-white">Talk to our team</h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-300">
            Not ready for a form? Reach us directly — we are happy to answer
            questions about your site, energy use or an existing system.
          </p>

          <ul class="mt-6 space-y-3">
            <li>
              <a
                :href="SITE.phoneHref"
                class="flex items-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/5"
              >
                <AppIcon name="phone" :size="18" class="text-solar-300" />
                {{ SITE.phoneDisplay }}
              </a>
            </li>
            <li>
              <a
                :href="`mailto:${SITE.email}`"
                class="flex items-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/5"
              >
                <AppIcon name="mail" :size="18" class="text-solar-300" />
                {{ SITE.email }}
              </a>
            </li>
            <li>
              <a
                :href="whatsappLink"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/5"
              >
                <AppIcon name="whatsapp" :size="18" class="text-solar-300" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>

          <p class="mt-5 flex items-center gap-2 text-xs text-ink-300">
            <AppIcon name="clock" :size="15" class="text-solar-300" />
            {{ SITE.hours }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { asset, SITE } from "../data/site";
import AppIcon from "./AppIcon.vue";

const props = defineProps({
  eyebrow: { type: String, default: "Start your solar journey" },
  title: {
    type: String,
    default: "Ready to make your energy work harder?",
  },
  description: {
    type: String,
    default:
      "Tell us about your home, business or industrial site. We will help you scope a solar system that fits your energy needs and budget.",
  },
  image: { type: String, default: "/images/opt/cta-solar.webp" },
  primaryLabel: { type: String, default: "Request a solar quote" },
  primaryTo: { type: String, default: "/inquire" },
  headingId: { type: String, default: "cta-heading" },
});

const imageSmall = computed(() => props.image.replace(/\.webp$/, "-800.webp"));

const whatsappLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello SunRevo, I would like to discuss a solar project.",
)}`;
</script>
