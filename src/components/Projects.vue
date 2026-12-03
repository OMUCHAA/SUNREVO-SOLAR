<template>
  <PageHero
    eyebrow="Selected work"
    title="Solar projects across Kenya."
    description="A selection of installations and equipment supplied by SunRevo — from battery storage and rooftop solar to solar water heating and ground-mounted arrays."
    image="/images/opt/page-projects.webp"
    image-alt="Ground-mounted solar panels installed on a lawn"
    :breadcrumbs="ROUTES['/projects'].breadcrumb"
  />

  <!-- Featured project -->
  <section class="section bg-white" aria-labelledby="featured-project-heading">
    <div class="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div v-reveal class="relative">
        <div class="overflow-hidden rounded-2xl bg-ink-100">
          <img
            :src="PROJECTS[0].image"
            :srcset="`${asset(PROJECTS[0].imageSmall)} 400w, ${asset(PROJECTS[0].image)} 800w`"
            sizes="(min-width: 1024px) 45vw, 90vw"
            :alt="PROJECTS[0].alt"
            width="800"
            height="600"
            loading="eager"
            decoding="async"
            class="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div
          class="absolute bottom-5 left-5 rounded-lg bg-ink-950/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-solar-300 backdrop-blur-sm"
        >
          {{ PROJECTS[0].category }}
        </div>
      </div>

      <div v-reveal="80">
        <p class="eyebrow">
          <span class="h-px w-7 bg-current opacity-60" aria-hidden="true" />
          Featured installation
        </p>

        <h2 id="featured-project-heading" class="display-2 mt-4">
          Inside a SunRevo battery installation.
        </h2>

        <p class="lead mt-5">
          Battery storage is central to many of our backup and hybrid systems.
          This installation uses a SunRevo lithium battery module in a protected
          equipment space.
        </p>

        <ul class="mt-6 space-y-3">
          <li
            v-for="item in featuredPoints"
            :key="item"
            class="flex items-start gap-3 text-sm font-semibold text-ink-800"
          >
            <AppIcon name="check-circle" :size="18" class="mt-0.5 shrink-0 text-solar-700" />
            {{ item }}
          </li>
        </ul>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <RouterLink to="/inquire" class="btn btn-primary">
            Discuss battery backup
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
          <RouterLink to="/services#backup" class="btn btn-outline">
            Backup &amp; hybrid systems
          </RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- Gallery -->
  <section class="section bg-sand-50" aria-labelledby="gallery-heading">
    <div class="container-x">
      <div
        v-reveal
        class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <SectionHeading
          eyebrow="More from the field"
          title="Installations and equipment."
          description="A closer look at some of the systems and components we work with."
          heading-id="gallery-heading"
        />

        <RouterLink to="/inquire" class="btn btn-outline shrink-0">
          Start your project
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-for="(project, index) in PROJECTS.slice(1)"
          :key="project.title"
          v-reveal="index * 60"
          :project="project"
        />
      </div>
    </div>
  </section>

  <!-- Project types -->
  <section class="section bg-white" aria-labelledby="project-types-heading">
    <div class="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="What we deliver"
          title="Systems for different sites and needs."
          description="The right approach depends on the property, the load and what you need the system to do."
          heading-id="project-types-heading"
        />

        <RouterLink to="/services" class="link-arrow mt-6">
          Explore all services
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>

      <ul class="grid gap-3 sm:grid-cols-2">
        <li
          v-for="(type, index) in projectTypes"
          :key="type.title"
          v-reveal="index * 60"
          class="flex gap-4 rounded-xl border border-ink-100 bg-sand-50 p-5"
        >
          <span
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-solar-700 shadow-sm"
            aria-hidden="true"
          >
            <AppIcon :name="type.icon" :size="20" />
          </span>
          <span>
            <span class="block text-sm font-bold text-ink-950">{{ type.title }}</span>
            <span class="mt-1 block text-sm leading-relaxed text-ink-600">
              {{ type.description }}
            </span>
          </span>
        </li>
      </ul>
    </div>
  </section>

  <CtaBand
    eyebrow="Your project next"
    title="Have a site in mind? Let's scope it properly."
    description="Share the location, energy needs and any constraints. We will help you understand the right system and the next steps."
  />
</template>

<script setup>
import { asset, PROJECTS, ROUTES } from "../data/site";
import { useSeo } from "../composables/useSeo";
import PageHero from "./PageHero.vue";
import SectionHeading from "./SectionHeading.vue";
import ProjectCard from "./ProjectCard.vue";
import CtaBand from "./CtaBand.vue";
import AppIcon from "./AppIcon.vue";

useSeo("/projects");

const featuredPoints = [
  "SunRevo lithium battery storage",
  "Integration with backup and hybrid systems",
  "Protected equipment installation",
];

const projectTypes = [
  {
    title: "Residential rooftop solar",
    description: "Rooftop systems, battery backup and solar water heating for homes.",
    icon: "home",
  },
  {
    title: "Commercial & industrial",
    description: "Larger systems scoped around business and industrial loads.",
    icon: "building",
  },
  {
    title: "Battery & backup",
    description: "Storage and hybrid systems for resilience during outages.",
    icon: "battery",
  },
  {
    title: "Ground-mounted arrays",
    description: "Solar arrays for sites with available ground space.",
    icon: "panel",
  },
];
</script>
