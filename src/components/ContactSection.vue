<template>
  <section id="contact" class="section bg-sand-50" aria-labelledby="contact-heading">
    <div class="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
      <div v-reveal>
        <SectionHeading
          eyebrow="Contact SunRevo"
          title="Tell us what you're planning."
          description="Share a few details about your property and energy needs. Our team will review your enquiry and get back to you within 24 hours."
          heading-id="contact-heading"
        />

        <ul class="mt-8 grid gap-4 sm:grid-cols-2">
          <li>
            <a
              :href="SITE.phoneHref"
              class="flex h-full items-start gap-3 rounded-xl border border-ink-100 bg-white p-4 transition hover:border-solar-300 hover:shadow-soft"
            >
              <span
                class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-solar-50 text-solar-700"
                aria-hidden="true"
              >
                <AppIcon name="phone" :size="19" />
              </span>
              <span>
                <span class="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-500">
                  Call us
                </span>
                <span class="mt-1 block text-sm font-semibold text-ink-950">
                  {{ SITE.phoneDisplay }}
                </span>
              </span>
            </a>
          </li>

          <li>
            <a
              :href="`mailto:${SITE.email}`"
              class="flex h-full items-start gap-3 rounded-xl border border-ink-100 bg-white p-4 transition hover:border-solar-300 hover:shadow-soft"
            >
              <span
                class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-solar-50 text-solar-700"
                aria-hidden="true"
              >
                <AppIcon name="mail" :size="19" />
              </span>
              <span>
                <span class="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-500">
                  Email us
                </span>
                <span class="mt-1 block break-all text-sm font-semibold text-ink-950">
                  {{ SITE.email }}
                </span>
              </span>
            </a>
          </li>

          <li class="flex items-start gap-3 rounded-xl border border-ink-100 bg-white p-4">
            <span
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-solar-50 text-solar-700"
              aria-hidden="true"
            >
              <AppIcon name="pin" :size="19" />
            </span>
            <span>
              <span class="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-500">
                Based in
              </span>
              <span class="mt-1 block text-sm font-semibold text-ink-950">
                {{ SITE.location }}
              </span>
              <span class="mt-0.5 block text-xs text-ink-500">
                Serving clients across Kenya
              </span>
            </span>
          </li>

          <li class="flex items-start gap-3 rounded-xl border border-ink-100 bg-white p-4">
            <span
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-solar-50 text-solar-700"
              aria-hidden="true"
            >
              <AppIcon name="clock" :size="19" />
            </span>
            <span>
              <span class="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-500">
                Availability
              </span>
              <span class="mt-1 block text-sm font-semibold text-ink-950">
                {{ SITE.hours }}
              </span>
            </span>
          </li>
        </ul>

        <div class="mt-8 rounded-xl border border-ink-100 bg-white p-5">
          <h3 class="text-sm font-bold uppercase tracking-[0.16em] text-ink-950">
            What happens next
          </h3>
          <ul class="mt-4 space-y-3">
            <li
              v-for="item in nextSteps"
              :key="item"
              class="flex items-start gap-3 text-sm text-ink-600"
            >
              <AppIcon
                name="check-circle"
                :size="18"
                class="mt-0.5 shrink-0 text-solar-700"
              />
              {{ item }}
            </li>
          </ul>
        </div>

        <a
          :href="whatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-dark mt-6 w-full sm:w-auto"
        >
          <AppIcon name="whatsapp" :size="18" />
          Chat with our team on WhatsApp
        </a>
      </div>

      <div id="quote" v-reveal="80" class="card p-6 sm:p-8">
        <div class="mb-6">
          <h3 class="text-xl font-semibold text-ink-950">Request a solar quote</h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-600">
            Fields marked <span class="font-semibold text-solar-700">*</span> are
            required. You can send your request through WhatsApp or email.
          </p>
        </div>

        <QuoteForm />
      </div>
    </div>
  </section>
</template>

<script setup>
import { SITE } from "../data/site";
import AppIcon from "./AppIcon.vue";
import SectionHeading from "./SectionHeading.vue";
import QuoteForm from "./QuoteForm.vue";

const nextSteps = [
  "We review your requirements and contact you to clarify details.",
  "We arrange a site survey where needed and recommend a right-sized system.",
  "You receive a clear proposal and quote with the next steps explained.",
];

const whatsappLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello SunRevo, I would like to discuss a solar project.",
)}`;
</script>
