<template>
  <PageHero
    eyebrow="Our services"
    title="Solar services for homes, businesses and industry."
    description="From the first site survey to installation, maintenance and equipment supply, SunRevo supports the full life of your solar system."
    image="/images/opt/page-services.webp"
    image-alt="Solar panels installed on a tiled rooftop"
    :breadcrumbs="ROUTES['/services'].breadcrumb"
  />

  <!-- Anchor navigation -->
  <div class="border-b border-ink-100 bg-white">
    <div class="container-x py-5">
      <nav aria-label="Solar services">
        <ul class="flex flex-wrap gap-2">
          <li v-for="service in SERVICES" :key="service.id">
            <RouterLink
              :to="{ path: '/services', hash: `#${service.id}` }"
              class="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 transition hover:border-solar-400 hover:bg-solar-50 hover:text-ink-950"
            >
              <AppIcon :name="service.icon" :size="17" class="text-solar-700" />
              {{ service.shortTitle }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </div>

  <!-- Service detail sections -->
  <div class="bg-white">
    <section
      v-for="(service, index) in SERVICES"
      :id="service.id"
      :key="service.id"
      class="scroll-mt-28 border-b border-ink-100 py-14 last:border-b-0 sm:py-16 lg:py-20"
      :aria-labelledby="`${service.id}-heading`"
    >
      <div class="container-x grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div
          v-reveal
          class="relative"
          :class="index % 2 === 1 ? 'lg:order-2' : ''"
        >
          <div class="overflow-hidden rounded-2xl bg-ink-100">
            <img
              :src="service.image"
              :srcset="`${asset(service.imageSmall)} 400w, ${asset(service.image)} 800w`"
              sizes="(min-width: 1024px) 45vw, 90vw"
              :alt="service.alt"
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
              class="aspect-[4/3] w-full object-cover"
            />
          </div>
          <span
            class="absolute left-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-solar-700 shadow-soft ring-1 ring-ink-100"
            aria-hidden="true"
          >
            <AppIcon :name="service.icon" :size="21" />
          </span>
        </div>

        <div
          v-reveal="80"
          :class="index % 2 === 1 ? 'lg:order-1' : ''"
        >
          <p class="eyebrow">
            <span class="h-px w-7 bg-current opacity-60" aria-hidden="true" />
            Service {{ String(index + 1).padStart(2, "0") }}
          </p>

          <h2
            :id="`${service.id}-heading`"
            class="display-2 mt-4"
          >
            {{ service.title }}
          </h2>

          <p class="lead mt-5">{{ service.description }}</p>

          <ul class="mt-6 space-y-3">
            <li
              v-for="feature in service.features"
              :key="feature"
              class="flex items-start gap-3 text-sm font-semibold text-ink-800"
            >
              <AppIcon
                name="check-circle"
                :size="18"
                class="mt-0.5 shrink-0 text-solar-700"
              />
              {{ feature }}
            </li>
          </ul>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <RouterLink to="/inquire" class="btn btn-primary">
              Request a quote
              <AppIcon name="arrow-right" :size="16" />
            </RouterLink>
            <RouterLink to="/contact" class="btn btn-outline">
              Talk to our team
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>

  <!-- Process -->
  <section class="section bg-sand-50" aria-labelledby="services-process-heading">
    <div class="container-x">
      <div v-reveal>
        <SectionHeading
          eyebrow="How we deliver"
          title="From first enquiry to system handover."
          description="A clear sequence keeps the project moving and keeps you informed at each stage."
          align="center"
          heading-id="services-process-heading"
        />
      </div>

      <div class="mt-12">
        <ProcessSteps />
      </div>
    </div>
  </section>

  <!-- Service FAQs -->
  <section class="section bg-white" aria-labelledby="services-faq-heading">
    <div class="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Service questions"
          title="Good to know before you start."
          description="These are the questions that come up most often when scoping a solar project."
          heading-id="services-faq-heading"
        />

        <RouterLink to="/contact" class="link-arrow mt-6">
          Ask us something else
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>

      <div v-reveal="80">
        <FaqList :items="FAQS.slice(0, 5)" />
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Scope your project"
    title="Tell us what you need the system to do."
    description="Share your energy needs, site and priorities. We will help you turn them into a practical solar plan."
  />
</template>

<script setup>
import { asset, FAQS, ROUTES, SERVICES } from "../data/site";
import { useSeo } from "../composables/useSeo";
import PageHero from "./PageHero.vue";
import SectionHeading from "./SectionHeading.vue";
import ProcessSteps from "./ProcessSteps.vue";
import FaqList from "./FaqList.vue";
import CtaBand from "./CtaBand.vue";
import AppIcon from "./AppIcon.vue";

useSeo("/services");
</script>
