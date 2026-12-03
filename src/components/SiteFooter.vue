<template>
  <footer class="bg-ink-950 text-ink-200" aria-labelledby="footer-heading">
    <h2 id="footer-heading" class="sr-only">SunRevo Solar footer</h2>

    <div class="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
      <div class="lg:col-span-4">
        <RouterLink
          to="/"
          class="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
          aria-label="SunRevo Power Systems home"
        >
          <img
            :src="asset(SITE.logoLight)"
            :srcset="`${asset(SITE.logoLightSmall)} 160w, ${asset(SITE.logoLight)} 320w`"
            sizes="110px"
            alt="SunRevo Power Systems"
            width="320"
            height="141"
            loading="lazy"
            class="h-11 w-auto"
          />
        </RouterLink>

        <p class="mt-5 max-w-sm text-sm leading-relaxed text-ink-300">
          Solar energy systems designed, installed and supported for homes,
          businesses and industries across Kenya.
        </p>

        <p class="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
          A {{ SITE.parent }} company
        </p>

        <div class="mt-6 flex flex-wrap gap-3">
          <a
            :href="whatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[2.75rem] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
          >
            <AppIcon name="whatsapp" :size="17" class="text-solar-300" />
            WhatsApp
          </a>
          <RouterLink
            to="/inquire"
            class="inline-flex min-h-[2.75rem] items-center gap-2 rounded-lg bg-solar-400 px-4 py-2 text-sm font-bold text-ink-950 transition hover:bg-solar-300"
          >
            Get a quote
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
        </div>
      </div>

      <div class="lg:col-span-2">
        <h3 class="text-sm font-bold uppercase tracking-[0.16em] text-white">
          Company
        </h3>
        <ul class="mt-4 space-y-2.5">
          <li v-for="item in companyLinks" :key="item.to">
            <RouterLink
              :to="item.to"
              class="inline-flex min-h-[2rem] items-center text-sm text-ink-300 transition hover:text-white"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="lg:col-span-3">
        <h3 class="text-sm font-bold uppercase tracking-[0.16em] text-white">
          Solar services
        </h3>
        <ul class="mt-4 space-y-2.5">
          <li v-for="service in SERVICES" :key="service.id">
            <RouterLink
              :to="{ path: '/services', hash: `#${service.id}` }"
              class="inline-flex min-h-[2rem] items-center text-sm text-ink-300 transition hover:text-white"
            >
              {{ service.shortTitle }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="lg:col-span-3">
        <h3 class="text-sm font-bold uppercase tracking-[0.16em] text-white">
          Contact
        </h3>
        <ul class="mt-4 space-y-3 text-sm">
          <li>
            <a
              :href="SITE.phoneHref"
              class="inline-flex min-h-[2rem] items-center gap-3 text-ink-300 transition hover:text-white"
            >
              <AppIcon name="phone" :size="17" class="shrink-0 text-solar-300" />
              {{ SITE.phoneDisplay }}
            </a>
          </li>
          <li>
            <a
              :href="`mailto:${SITE.email}`"
              class="inline-flex min-h-[2rem] items-center gap-3 text-ink-300 transition hover:text-white"
            >
              <AppIcon name="mail" :size="17" class="shrink-0 text-solar-300" />
              {{ SITE.email }}
            </a>
          </li>
          <li>
            <a
              :href="`mailto:${SITE.emailAlt}`"
              class="inline-flex min-h-[2rem] items-center gap-3 text-ink-300 transition hover:text-white"
            >
              <AppIcon name="mail" :size="17" class="shrink-0 text-solar-300" />
              {{ SITE.emailAlt }}
            </a>
          </li>
          <li class="flex items-start gap-3 text-ink-300">
            <AppIcon name="pin" :size="17" class="mt-0.5 shrink-0 text-solar-300" />
            <span>{{ SITE.location }}<br />Serving clients across Kenya</span>
          </li>
          <li class="flex items-start gap-3 text-ink-300">
            <AppIcon name="clock" :size="17" class="mt-0.5 shrink-0 text-solar-300" />
            <span>{{ SITE.hours }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div
        class="container-x flex flex-col gap-3 pt-5 pb-24 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>
          © {{ currentYear }} {{ SITE.legalName }}. All rights reserved.
        </p>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <RouterLink to="/privacy" class="transition hover:text-white">
            Privacy policy
          </RouterLink>
          <a
            href="https://www.freepik.com"
            target="_blank"
            rel="noopener noreferrer"
            class="transition hover:text-white"
          >
            Selected photography via Freepik
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { asset, SITE, SERVICES } from "../data/site";
import AppIcon from "./AppIcon.vue";

const currentYear = new Date().getFullYear();

const companyLinks = [
  { label: "About SunRevo", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
  { label: "Request a quote", to: "/inquire" },
];

const whatsappLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello SunRevo, I would like to enquire about a solar solution.",
)}`;
</script>
