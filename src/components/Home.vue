<template>
  <Hero />

  <!-- Company introduction -->
  <section class="section bg-white" aria-labelledby="intro-heading">
    <div class="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Who we are"
          title="Solar power, delivered with engineering discipline."
          description="SunRevo Power Systems started as a solar lighting company with a simple goal: make clean energy accessible. Today we design, supply and install solar systems for homes, businesses and institutions across Kenya."
          heading-id="intro-heading"
        />

        <p class="mt-4 max-w-xl text-sm leading-relaxed text-ink-600 sm:text-base">
          Our work combines practical engineering, quality components and
          long-term support — so every system is built to perform, not just to
          sell. We are based in Mombasa and deliver projects nationwide.
        </p>

        <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-ink-700">
          <span class="inline-flex items-center gap-2">
            <AppIcon name="pin" :size="17" class="text-solar-700" />
            Mombasa, Kenya
          </span>
          <span class="inline-flex items-center gap-2">
            <AppIcon name="map" :size="17" class="text-solar-700" />
            Kenya-wide delivery
          </span>
          <span class="inline-flex items-center gap-2">
            <AppIcon name="building" :size="17" class="text-solar-700" />
            A {{ SITE.parent }} company
          </span>
        </div>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <RouterLink to="/about" class="btn btn-dark">
            About SunRevo
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
          <RouterLink to="/projects" class="btn btn-outline">
            View our projects
          </RouterLink>
        </div>
      </div>

      <div v-reveal="80" class="relative pb-12">
        <div class="overflow-hidden rounded-2xl bg-ink-100">
          <img
            :src="asset('/images/opt/about-story.webp')"
            :srcset="`${asset('/images/opt/about-story-500.webp')} 500w, ${asset('/images/opt/about-story.webp')} 1000w`"
            sizes="(min-width: 1024px) 45vw, 90vw"
            alt="Solar panels installed on a pitched roof"
            width="1000"
            height="750"
            loading="lazy"
            decoding="async"
            class="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div
          class="absolute inset-x-4 bottom-0 rounded-xl border border-ink-100 bg-white p-5 shadow-lift sm:left-6 sm:right-auto sm:w-80"
        >
          <p class="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-solar-700">
            End-to-end delivery
          </p>
          <ul class="mt-3 grid gap-2 text-sm font-semibold text-ink-800">
            <li class="flex items-center gap-2">
              <AppIcon name="check-circle" :size="17" class="text-solar-700" />
              System design &amp; sizing
            </li>
            <li class="flex items-center gap-2">
              <AppIcon name="check-circle" :size="17" class="text-solar-700" />
              Professional installation
            </li>
            <li class="flex items-center gap-2">
              <AppIcon name="check-circle" :size="17" class="text-solar-700" />
              Maintenance &amp; support
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Solutions -->
  <section class="section bg-sand-50" aria-labelledby="solutions-heading">
    <div class="container-x">
      <div v-reveal>
        <SectionHeading
          eyebrow="Our solar solutions"
          title="Systems built around how you live and work."
          description="From a single rooftop installation to a larger commercial system, we scope every project around your energy use, site and budget."
          align="center"
          heading-id="solutions-heading"
          max-width="max-w-3xl"
        />
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ServiceCard
          v-for="(service, index) in SERVICES"
          :key="service.id"
          v-reveal="index * 60"
          :service="service"
        />
      </div>

      <div
        class="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink-200/70 pt-6 sm:flex-row sm:items-center"
      >
        <p class="text-sm text-ink-600">
          Not sure which system fits your property?
        </p>
        <RouterLink to="/contact" class="link-arrow">
          Talk to our team
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Why SunRevo -->
  <section
    class="relative isolate overflow-hidden bg-ink-950"
    aria-labelledby="why-heading"
  >
    <div
      class="pointer-events-none absolute -right-40 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-solar-500/10 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-0 grain opacity-30"
      aria-hidden="true"
    />

    <div class="container-x relative py-16 sm:py-20 lg:py-28">
      <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div v-reveal class="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Why SunRevo"
            title="The right system, installed the right way."
            description="We combine technical experience with a straightforward approach: understand the load, design for the site, and support the system after handover."
            light
            heading-id="why-heading"
          />

          <p class="mt-5 max-w-md border-l-2 border-solar-400 pl-4 text-sm italic leading-relaxed text-ink-300">
            We would rather recommend the right system than the biggest one.
          </p>

          <RouterLink to="/about" class="btn btn-ghost-light mt-8">
            More about our approach
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
        </div>

        <ValueGrid :columns="2" light />
      </div>
    </div>
  </section>

  <!-- Process -->
  <section class="section bg-white" aria-labelledby="process-heading">
    <div class="container-x">
      <div v-reveal>
        <SectionHeading
          eyebrow="How we work"
          title="A clear process from first call to handover."
          description="No guesswork and no surprises. Here is how a SunRevo project typically moves forward."
          align="center"
          heading-id="process-heading"
        />
      </div>

      <div class="mt-12">
        <ProcessSteps />
      </div>

      <div class="mt-12 text-center">
        <RouterLink to="/inquire" class="btn btn-primary">
          Start with a consultation
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Industries -->
  <section class="section bg-sand-50" aria-labelledby="industries-heading">
    <div class="container-x grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Industries we serve"
          title="Solar for the way Kenya works."
          description="Every property has a different load profile, roof or site. We adapt the system to the setting rather than forcing one template."
          heading-id="industries-heading"
        />

        <RouterLink to="/contact" class="link-arrow mt-6">
          Discuss your sector
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>

      <ul class="grid gap-3 sm:grid-cols-2">
        <li
          v-for="(industry, index) in INDUSTRIES"
          :key="industry.name"
          v-reveal="index * 50"
          class="flex gap-4 rounded-xl border border-ink-100 bg-white p-5 transition duration-300 hover:border-solar-300 hover:shadow-soft"
        >
          <span
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-solar-50 text-solar-700"
            aria-hidden="true"
          >
            <AppIcon :name="industry.icon" :size="20" />
          </span>
          <span>
            <span class="block text-sm font-bold text-ink-950">{{ industry.name }}</span>
            <span class="mt-1 block text-sm leading-relaxed text-ink-600">
              {{ industry.description }}
            </span>
          </span>
        </li>
      </ul>
    </div>
  </section>

  <!-- Projects -->
  <section class="section bg-white" aria-labelledby="projects-heading">
    <div class="container-x">
      <div
        v-reveal
        class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <SectionHeading
          eyebrow="Selected work"
          title="Solar systems in the field."
          description="A selection of installations and equipment supplied by SunRevo."
          heading-id="projects-heading"
        />

        <RouterLink to="/projects" class="btn btn-outline shrink-0">
          View all projects
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-for="(project, index) in PROJECTS.slice(0, 3)"
          :key="project.title"
          v-reveal="index * 70"
          :project="project"
        />
      </div>
    </div>
  </section>

  <!-- Sustainability -->
  <section class="section bg-sand-50" aria-labelledby="sustainability-heading">
    <div class="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div v-reveal class="relative">
        <div
          class="absolute -inset-3 rounded-3xl border border-solar-200/70"
          aria-hidden="true"
        />
        <div class="relative overflow-hidden rounded-2xl bg-ink-100">
          <img
            :src="asset('/images/opt/sustainability.webp')"
            :srcset="`${asset('/images/opt/sustainability-500.webp')} 500w, ${asset('/images/opt/sustainability.webp')} 1000w`"
            sizes="(min-width: 1024px) 45vw, 90vw"
            alt="Ground-mounted solar panels on a grassy site"
            width="1000"
            height="750"
            loading="lazy"
            decoding="async"
            class="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>

      <div v-reveal="80">
        <SectionHeading
          eyebrow="Our commitment to sustainability"
          title="Cleaner energy. Lower operating costs."
          description="Solar is not only an environmental decision. It is a practical way to reduce exposure to rising electricity costs and build more resilient operations."
          heading-id="sustainability-heading"
        />

        <ul class="mt-7 grid gap-3 sm:grid-cols-3">
          <li
            v-for="benefit in sustainabilityBenefits"
            :key="benefit.title"
            class="rounded-xl border border-ink-100 bg-white p-4"
          >
            <AppIcon :name="benefit.icon" :size="20" class="text-solar-700" />
            <p class="mt-3 text-sm font-bold text-ink-950">{{ benefit.title }}</p>
            <p class="mt-1 text-xs leading-relaxed text-ink-600">
              {{ benefit.description }}
            </p>
          </li>
        </ul>

        <RouterLink to="/inquire" class="btn btn-dark mt-7">
          Plan your transition
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section bg-white" aria-labelledby="faq-heading">
    <div class="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Frequently asked questions"
          title="Straight answers before you commit."
          description="A few questions we hear often. If yours is not here, ask us directly — we are happy to explain the options."
          heading-id="faq-heading"
        />

        <div class="mt-8 rounded-xl border border-ink-100 bg-sand-50 p-5">
          <p class="text-sm font-bold text-ink-950">Still have a question?</p>
          <p class="mt-1 text-sm leading-relaxed text-ink-600">
            Talk to a member of our team about your site or an existing system.
          </p>
          <div class="mt-4 flex flex-col gap-2 sm:flex-row">
            <RouterLink to="/contact" class="btn btn-dark">
              Contact us
            </RouterLink>
            <a :href="whatsappLink" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
              <AppIcon name="whatsapp" :size="17" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div v-reveal="80">
        <FaqList :items="FAQS.slice(0, 6)" />
      </div>
    </div>
  </section>

  <ContactSection />
</template>

<script setup>
import { asset, FAQS, INDUSTRIES, PROJECTS, SERVICES, SITE } from "../data/site";
import { useSeo } from "../composables/useSeo";
import Hero from "./Hero.vue";
import SectionHeading from "./SectionHeading.vue";
import ServiceCard from "./ServiceCard.vue";
import ValueGrid from "./ValueGrid.vue";
import ProcessSteps from "./ProcessSteps.vue";
import ProjectCard from "./ProjectCard.vue";
import FaqList from "./FaqList.vue";
import ContactSection from "./ContactSection.vue";
import AppIcon from "./AppIcon.vue";

useSeo("/");

const sustainabilityBenefits = [
  {
    title: "Lower energy costs",
    description: "Generate part of your own electricity and reduce monthly bills.",
    icon: "gauge",
  },
  {
    title: "Cleaner operations",
    description: "Cut reliance on grid and fossil-fuel power at your property.",
    icon: "leaf",
  },
  {
    title: "Long-term resilience",
    description: "Keep critical loads running with battery-backed solar.",
    icon: "shield",
  },
];

const whatsappLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello SunRevo, I have a question about a solar project.",
)}`;
</script>
