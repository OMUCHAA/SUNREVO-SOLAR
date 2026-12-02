<template>
  <PageHero
    eyebrow="Contact SunRevo"
    title="Let's plan your solar project."
    description="Call, email or send a WhatsApp message. If you already have a few details, the quote form below is the fastest way to start."
    image="/images/opt/page-contact.webp"
    image-alt="Solar panels on a home with a green landscape in the background"
    :breadcrumbs="ROUTES['/contact'].breadcrumb"
  />

  <ContactSection />

  <!-- Helpful preparation -->
  <section class="section bg-white" aria-labelledby="prepare-heading">
    <div class="container-x">
      <div v-reveal>
        <SectionHeading
          eyebrow="Before you call"
          title="A few details help us respond well."
          description="You do not need everything ready to start a conversation. If you have any of these, it helps us understand your project faster."
          align="center"
          heading-id="prepare-heading"
        />
      </div>

      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <article
          v-for="(item, index) in preparation"
          :key="item.title"
          v-reveal="index * 60"
          class="rounded-2xl border border-ink-100 bg-sand-50 p-6"
        >
          <span
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-solar-700 shadow-sm"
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

  <!-- Short FAQ -->
  <section class="section bg-sand-50" aria-labelledby="contact-faq-heading">
    <div class="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Quick answers"
          title="Common questions about getting in touch."
          description="A few practical answers before you send your enquiry."
          heading-id="contact-faq-heading"
        />

        <div class="mt-7 space-y-3 text-sm text-ink-600">
          <p class="flex items-start gap-3">
            <AppIcon name="clock" :size="18" class="mt-0.5 shrink-0 text-solar-700" />
            We aim to respond to enquiries within 24 hours.
          </p>
          <p class="flex items-start gap-3">
            <AppIcon name="map" :size="18" class="mt-0.5 shrink-0 text-solar-700" />
            We are based in Mombasa and work with clients across Kenya.
          </p>
        </div>
      </div>

      <div v-reveal="80">
        <FaqList :items="FAQS.slice(2, 6)" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { FAQS, ROUTES } from "../data/site";
import { useSeo } from "../composables/useSeo";
import PageHero from "./PageHero.vue";
import ContactSection from "./ContactSection.vue";
import SectionHeading from "./SectionHeading.vue";
import FaqList from "./FaqList.vue";
import AppIcon from "./AppIcon.vue";

useSeo("/contact");

const preparation = [
  {
    title: "Your latest electricity bill",
    description:
      "A recent bill helps us understand your consumption and the tariff you are on.",
    icon: "file",
  },
  {
    title: "A sense of your roof or site",
    description:
      "Roof type, available space and shading all affect the system design.",
    icon: "home",
  },
  {
    title: "Your priorities",
    description:
      "Lower bills, backup power, off-grid operation or a specific load — tell us what matters most.",
    icon: "gauge",
  },
];
</script>
