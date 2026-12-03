<template>
  <PageHero
    eyebrow="Request a quote"
    title="Tell us about your solar project."
    description="Share a few details about your property and energy needs. We will review your enquiry and get back to you within 24 hours."
    image="/images/opt/page-inquire.webp"
    image-alt="SunRevo inverters and battery storage installed in a utility room"
    :breadcrumbs="ROUTES['/inquire'].breadcrumb"
  />

  <section class="section bg-sand-50" aria-labelledby="inquire-heading">
    <div class="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Start here"
          title="A useful first conversation starts with a few details."
          description="You do not need a finished specification. Tell us what you know and we will help clarify the rest."
          heading-id="inquire-heading"
        />

        <div class="mt-8 rounded-xl border border-ink-100 bg-white p-5">
          <h3 class="text-sm font-bold uppercase tracking-[0.16em] text-ink-950">
            What happens next
          </h3>
          <ol class="mt-4 space-y-4">
            <li
              v-for="(step, index) in nextSteps"
              :key="step.title"
              class="flex gap-3"
            >
              <span
                class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-950 text-xs font-bold text-solar-300"
                aria-hidden="true"
              >
                {{ index + 1 }}
              </span>
              <span>
                <span class="block text-sm font-semibold text-ink-950">
                  {{ step.title }}
                </span>
                <span class="mt-0.5 block text-sm leading-relaxed text-ink-600">
                  {{ step.description }}
                </span>
              </span>
            </li>
          </ol>
        </div>

        <div class="mt-6 space-y-3">
          <a
            :href="SITE.phoneHref"
            class="flex items-center gap-3 rounded-lg border border-ink-100 bg-white px-4 py-3 text-sm font-semibold text-ink-950 transition hover:border-solar-300"
          >
            <AppIcon name="phone" :size="18" class="text-solar-700" />
            {{ SITE.phoneDisplay }}
          </a>
          <a
            :href="`mailto:${SITE.email}`"
            class="flex items-center gap-3 rounded-lg border border-ink-100 bg-white px-4 py-3 text-sm font-semibold text-ink-950 transition hover:border-solar-300"
          >
            <AppIcon name="mail" :size="18" class="text-solar-700" />
            {{ SITE.email }}
          </a>
          <a
            :href="whatsappLink"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-3 rounded-lg border border-ink-100 bg-white px-4 py-3 text-sm font-semibold text-ink-950 transition hover:border-solar-300"
          >
            <AppIcon name="whatsapp" :size="18" class="text-solar-700" />
            Chat on WhatsApp
          </a>
        </div>

        <p class="mt-6 flex items-center gap-2 text-sm font-semibold text-ink-700">
          <AppIcon name="clock" :size="17" class="text-solar-700" />
          {{ SITE.hours }} · Response within 24 hours
        </p>
      </div>

      <div v-reveal="80" class="card p-6 sm:p-8">
        <div class="mb-6">
          <h2 class="text-xl font-semibold text-ink-950">Solar quote request</h2>
          <p class="mt-2 text-sm leading-relaxed text-ink-600">
            Fields marked <span class="font-semibold text-solar-700">*</span> are
            required. Send your request through WhatsApp or email.
          </p>
        </div>

        <QuoteForm />
      </div>
    </div>
  </section>

  <section class="section bg-white" aria-labelledby="inquire-faq-heading">
    <div class="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Before you send"
          title="Questions that often come up."
          description="If your question is not answered here, include it in the form or contact us directly."
          heading-id="inquire-faq-heading"
        />

        <RouterLink to="/contact" class="link-arrow mt-6">
          Contact us directly
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>

      <div v-reveal="80">
        <FaqList :items="FAQS.slice(0, 5)" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { FAQS, ROUTES, SITE } from "../data/site";
import { useSeo } from "../composables/useSeo";
import PageHero from "./PageHero.vue";
import SectionHeading from "./SectionHeading.vue";
import QuoteForm from "./QuoteForm.vue";
import FaqList from "./FaqList.vue";
import AppIcon from "./AppIcon.vue";

useSeo("/inquire");

const nextSteps = [
  {
    title: "We review your enquiry",
    description: "Our team looks at your requirements and location.",
  },
  {
    title: "We clarify the details",
    description: "We contact you to understand the site and energy needs.",
  },
  {
    title: "You receive a proposal",
    description: "We recommend a system and share a clear quote.",
  },
];

const whatsappLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello SunRevo, I would like to request a solar quote.",
)}`;
</script>
