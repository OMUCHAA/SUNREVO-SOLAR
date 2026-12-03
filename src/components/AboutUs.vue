<template>
  <PageHero
    eyebrow="About SunRevo"
    title="Engineering a brighter, cleaner Kenya."
    description="We are a Mombasa-based solar company helping homes, businesses and institutions take control of their energy with practical, well-designed solar systems."
    image="/images/opt/page-about.webp"
    image-alt="Solar panels installed across the roof of a home"
    :breadcrumbs="ROUTES['/about'].breadcrumb"
  />

  <!-- Story -->
  <section class="section bg-white" aria-labelledby="story-heading">
    <div class="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div v-reveal class="relative order-2 lg:order-1">
        <div class="overflow-hidden rounded-2xl bg-ink-100">
          <img
            :src="asset('/images/opt/about-story.webp')"
            :srcset="`${asset('/images/opt/about-story-500.webp')} 500w, ${asset('/images/opt/about-story.webp')} 1000w`"
            sizes="(min-width: 1024px) 45vw, 90vw"
            alt="Rooftop solar array installed on a home"
            width="1000"
            height="750"
            loading="lazy"
            decoding="async"
            class="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div
          class="absolute -bottom-5 right-4 rounded-xl border border-ink-100 bg-white px-5 py-4 shadow-lift sm:right-6"
        >
          <p class="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-solar-700">
            Part of
          </p>
          <p class="mt-1 text-sm font-bold text-ink-950">{{ SITE.parent }}</p>
        </div>
      </div>

      <div v-reveal="80" class="order-1 lg:order-2">
        <SectionHeading
          eyebrow="Our story"
          title="From solar lighting to complete solar systems."
          description="SunRevo Power Systems began with a focus on solar lighting and a straightforward mission: make clean, sustainable energy accessible to more people."
          heading-id="story-heading"
        />

        <div class="mt-5 space-y-4 text-sm leading-relaxed text-ink-600 sm:text-base">
          <p>
            Over time, that focus grew into a full solar business. Today we
            supply and install high-quality solar energy systems for homes,
            businesses and institutions — combining modern technology with
            practical experience in the field.
          </p>
          <p>
            Our solutions are designed to lower energy costs, improve resilience
            and support a greener future. We work from Mombasa and deliver
            projects across Kenya, with support that continues after the system
            is handed over.
          </p>
        </div>

        <ul class="mt-7 grid gap-3 sm:grid-cols-2">
          <li
            v-for="item in atAGlance"
            :key="item.label"
            class="flex items-center gap-3 rounded-lg border border-ink-100 bg-sand-50 px-4 py-3 text-sm font-semibold text-ink-800"
          >
            <AppIcon :name="item.icon" :size="18" class="shrink-0 text-solar-700" />
            {{ item.label }}
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Mission / vision / values -->
  <section class="section bg-sand-50" aria-labelledby="mission-heading">
    <div class="container-x">
      <div v-reveal>
        <SectionHeading
          eyebrow="What drives us"
          title="A clear purpose, applied to every project."
          description="Our mission, vision and values keep the work grounded in what matters to the people and businesses we serve."
          align="center"
          heading-id="mission-heading"
        />
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <article
          v-for="(item, index) in purpose"
          :key="item.title"
          v-reveal="index * 70"
          class="rounded-2xl border border-ink-100 bg-white p-6 shadow-soft"
        >
          <span
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-solar-300"
            aria-hidden="true"
          >
            <AppIcon :name="item.icon" :size="21" />
          </span>
          <h3 class="mt-5 text-lg font-semibold text-ink-950">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-600">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>

  <!-- Values -->
  <section class="section bg-white" aria-labelledby="values-heading">
    <div class="container-x grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Our values"
          title="How we approach the work."
          description="Solar is a long-term investment. The way a system is specified, installed and supported matters as much as the equipment itself."
          heading-id="values-heading"
        />
      </div>

      <ValueGrid :columns="2" />
    </div>
  </section>

  <!-- Approach -->
  <section class="section bg-sand-50" aria-labelledby="approach-heading">
    <div class="container-x">
      <div v-reveal>
        <SectionHeading
          eyebrow="Our approach"
          title="Understand first. Design deliberately. Support consistently."
          description="We keep the process practical and transparent, from the first site visit to the final handover."
          align="center"
          heading-id="approach-heading"
        />
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <article
          v-for="(item, index) in approach"
          :key="item.title"
          v-reveal="index * 70"
          class="border-t-2 border-ink-950 pt-5"
        >
          <p class="font-display text-xs font-bold tracking-[0.22em] text-solar-700">
            0{{ index + 1 }}
          </p>
          <h3 class="mt-3 text-lg font-semibold text-ink-950">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-600">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>

  <!-- Coverage -->
  <section class="section bg-white" aria-labelledby="coverage-heading">
    <div class="container-x grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Where we work"
          title="Based in Mombasa. Working across Kenya."
          description="Our team is rooted in Mombasa and delivers projects nationwide. Share your location and we will confirm how we can support your site."
          heading-id="coverage-heading"
        />

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <RouterLink to="/contact" class="btn btn-dark">
            Contact our team
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
          <RouterLink to="/projects" class="btn btn-outline">
            See selected projects
          </RouterLink>
        </div>
      </div>

      <ul class="grid gap-3 sm:grid-cols-2">
        <li
          v-for="(item, index) in coverage"
          :key="item.label"
          v-reveal="index * 60"
          class="rounded-xl border border-ink-100 bg-sand-50 p-5"
        >
          <AppIcon :name="item.icon" :size="22" class="text-solar-700" />
          <p class="mt-3 text-sm font-bold text-ink-950">{{ item.label }}</p>
          <p class="mt-1 text-xs leading-relaxed text-ink-600">
            {{ item.description }}
          </p>
        </li>
      </ul>
    </div>
  </section>

  <CtaBand
    title="Let's build a solar plan around your property."
    description="Tell us about your energy needs and site. We will help you understand the options and the next steps."
  />
</template>

<script setup>
import { asset, ROUTES, SITE } from "../data/site";
import { useSeo } from "../composables/useSeo";
import PageHero from "./PageHero.vue";
import SectionHeading from "./SectionHeading.vue";
import ValueGrid from "./ValueGrid.vue";
import CtaBand from "./CtaBand.vue";
import AppIcon from "./AppIcon.vue";

useSeo("/about");

const atAGlance = [
  { label: "Mombasa-based team", icon: "pin" },
  { label: "Kenya-wide project delivery", icon: "map" },
  { label: "Residential, commercial & industrial", icon: "building" },
  { label: `A ${SITE.parent} company`, icon: "shield" },
];

const purpose = [
  {
    title: "Our mission",
    description:
      "To make reliable solar energy accessible to homes, businesses and institutions across Kenya — with systems that are well designed, well installed and properly supported.",
    icon: "compass",
  },
  {
    title: "Our vision",
    description:
      "A Kenya where clean, resilient energy is a practical default for more properties, not a luxury reserved for a few.",
    icon: "sun",
  },
  {
    title: "Our commitment",
    description:
      "Practical engineering, honest recommendations and long-term support. We want the system to keep delivering value long after installation day.",
    icon: "shield",
  },
];

const approach = [
  {
    title: "Understand the load",
    description:
      "We start with how you actually use energy — not a generic system size. That means reviewing consumption, priorities and backup needs.",
  },
  {
    title: "Design for the site",
    description:
      "Roof type, shading, mounting space and equipment location all shape the design. We recommend what fits the property and the budget.",
  },
  {
    title: "Support after handover",
    description:
      "A solar system needs attention over time. We remain available for maintenance, repairs and advice as your needs change.",
  },
];

const coverage = [
  {
    label: "Mombasa & the coast",
    description: "Our home base, with local site visits and support.",
    icon: "pin",
  },
  {
    label: "Nationwide projects",
    description: "Delivery and installation for clients across Kenya.",
    icon: "map",
  },
  {
    label: "Homes & businesses",
    description: "Residential, commercial and institutional systems.",
    icon: "home",
  },
  {
    label: "Industrial sites",
    description: "Larger systems scoped around industrial loads and conditions.",
    icon: "factory",
  },
];
</script>
