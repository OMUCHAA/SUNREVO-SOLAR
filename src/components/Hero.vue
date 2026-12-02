<template>
  <section
    class="relative isolate overflow-hidden bg-ink-950"
    aria-labelledby="hero-title"
  >
    <picture>
      <source
        type="image/avif"
        media="(max-width: 767px)"
        :srcset="heroMobileAvif"
      />
      <source media="(max-width: 767px)" :srcset="heroMobile" />
      <source
        type="image/avif"
        :srcset="`${hero960Avif} 960w, ${hero1440Avif} 1440w, ${hero1920Avif} 1920w`"
        sizes="100vw"
      />
      <img
        :src="hero1920"
        :srcset="`${hero960} 960w, ${hero1440} 1440w, ${hero1920} 1920w`"
        sizes="100vw"
        alt="Ground-mounted solar panels at sunset"
        width="1920"
        height="1210"
        fetchpriority="high"
        loading="eager"
        decoding="async"
        class="absolute inset-0 h-full w-full object-cover object-center motion-safe:animate-slow-zoom"
      />
    </picture>

    <div
      class="absolute inset-0 hero-overlay-mobile md:hero-overlay"
      aria-hidden="true"
    />

    <div
      class="container-x relative flex min-h-[38rem] flex-col justify-center py-16 sm:min-h-[calc(100svh-7rem)] sm:py-20 lg:min-h-[42rem] lg:py-28"
    >
      <div class="max-w-3xl">
        <p class="eyebrow eyebrow-light">
          <span class="h-px w-8 bg-current opacity-60" aria-hidden="true" />
          Solar energy solutions in Kenya
        </p>

        <h1
          id="hero-title"
          class="mt-5 font-display text-[clamp(2.75rem,6.5vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white"
        >
          Clean solar power, engineered for life in Kenya.
        </h1>

        <p class="mt-6 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg">
          SunRevo designs, installs and supports solar energy systems for homes,
          businesses and industries — from rooftop solar and battery backup to
          water heating and energy audits.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <RouterLink to="/inquire" class="btn btn-primary">
            Request a solar quote
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
          <RouterLink to="/services" class="btn btn-ghost-light">
            Explore our services
            <AppIcon name="arrow-up-right" :size="16" />
          </RouterLink>
        </div>

        <p class="mt-6 flex items-center gap-2 text-xs font-semibold text-ink-300">
          <AppIcon name="check-circle" :size="16" class="text-solar-300" />
          A {{ SITE.parent }} company · Mombasa-based, serving Kenya
        </p>
      </div>
    </div>

    <div class="relative border-t border-white/10 bg-ink-950/40 backdrop-blur-sm">
      <div class="container-x py-4">
        <TrustStrip light />
      </div>
    </div>
  </section>
</template>

<script setup>
import { asset, SITE } from "../data/site";
import AppIcon from "./AppIcon.vue";
import TrustStrip from "./TrustStrip.vue";

const hero960 = asset("/images/opt/hero-960.webp");
const hero1440 = asset("/images/opt/hero-1440.webp");
const hero1920 = asset("/images/opt/hero-1920.webp");
const heroMobile = asset("/images/opt/hero-mobile.webp");

const hero960Avif = asset("/images/opt/hero-960.avif");
const hero1440Avif = asset("/images/opt/hero-1440.avif");
const hero1920Avif = asset("/images/opt/hero-1920.avif");
const heroMobileAvif = asset("/images/opt/hero-mobile.avif");
</script>
