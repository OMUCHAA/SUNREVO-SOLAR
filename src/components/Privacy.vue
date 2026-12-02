<template>
  <section class="border-b border-ink-100 bg-ink-950" aria-labelledby="privacy-title">
    <div class="container-x py-12 sm:py-16">
      <nav aria-label="Breadcrumb">
        <ol class="flex flex-wrap items-center gap-2 text-xs text-ink-300">
          <li class="flex items-center gap-2">
            <RouterLink to="/" class="transition-colors hover:text-white">Home</RouterLink>
            <span class="text-ink-500" aria-hidden="true">/</span>
          </li>
          <li class="text-solar-300" aria-current="page">Privacy</li>
        </ol>
      </nav>

      <p class="eyebrow eyebrow-light mt-8">
        <span class="h-px w-7 bg-current opacity-60" aria-hidden="true" />
        Privacy
      </p>

      <h1
        id="privacy-title"
        class="mt-4 font-display text-[clamp(2.4rem,5vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white"
      >
        Privacy policy
      </h1>

      <p class="mt-4 text-sm text-ink-300">
        Last updated: 2 December 2026
      </p>
    </div>
  </section>

  <section class="section bg-white">
    <div class="container-x max-w-3xl">
      <div class="rounded-2xl border border-solar-200 bg-solar-50 p-6">
        <h2 class="text-lg font-semibold text-ink-950">The short version</h2>
        <ul class="mt-4 space-y-3 text-sm leading-relaxed text-ink-700">
          <li class="flex items-start gap-3">
            <AppIcon name="check-circle" :size="18" class="mt-0.5 shrink-0 text-solar-700" />
            We use the details you share only to respond to your enquiry and prepare
            a solar proposal.
          </li>
          <li class="flex items-start gap-3">
            <AppIcon name="check-circle" :size="18" class="mt-0.5 shrink-0 text-solar-700" />
            This website does not use advertising or analytics cookies.
          </li>
          <li class="flex items-start gap-3">
            <AppIcon name="check-circle" :size="18" class="mt-0.5 shrink-0 text-solar-700" />
            The quote form opens WhatsApp or your email app. Your details are not
            stored on this website.
          </li>
        </ul>
      </div>

      <div class="mt-10 space-y-10">
        <section aria-labelledby="info-provide">
          <h2 id="info-provide" class="display-3">Information you provide</h2>
          <p class="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
            When you contact us or use the quote form, you may share your name,
            phone number, email address, property type, service interest, project
            location and a description of your energy needs. Providing this
            information is optional, but we need enough detail to respond usefully.
          </p>
        </section>

        <section aria-labelledby="info-use">
          <h2 id="info-use" class="display-3">How we use your information</h2>
          <p class="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
            We use the information to respond to your enquiry, understand your
            requirements, prepare a quote, arrange a site visit where needed, and
            communicate with you about a potential or active project.
          </p>
        </section>

        <section aria-labelledby="info-share">
          <h2 id="info-share" class="display-3">When information is shared</h2>
          <p class="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
            We do not sell your personal information. Your details may be seen by
            members of the SunRevo team who need them to respond to your enquiry.
            If you choose to send your request through WhatsApp or email, that
            communication is also handled by the relevant messaging or email
            provider under its own terms.
          </p>
        </section>

        <section aria-labelledby="info-cookies">
          <h2 id="info-cookies" class="display-3">Cookies and analytics</h2>
          <p class="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
            This website does not set advertising or analytics cookies. Fonts are
            served from this website, and the site does not include third-party
            tracking scripts. If this changes, this policy will be updated.
          </p>
        </section>

        <section aria-labelledby="info-choices">
          <h2 id="info-choices" class="display-3">Your choices</h2>
          <p class="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
            You can ask us to access, correct or delete the information you have
            shared with us. Contact us using the details below and we will respond
            to your request.
          </p>
        </section>

        <section aria-labelledby="info-contact">
          <h2 id="info-contact" class="display-3">Contact</h2>
          <p class="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
            For privacy questions, contact SunRevo Power Systems:
          </p>
          <ul class="mt-4 space-y-2 text-sm">
            <li>
              <a :href="`mailto:${SITE.email}`" class="font-semibold text-ink-950 underline underline-offset-2 hover:text-solar-700">
                {{ SITE.email }}
              </a>
            </li>
            <li>
              <a :href="SITE.phoneHref" class="font-semibold text-ink-950 underline underline-offset-2 hover:text-solar-700">
                {{ SITE.phoneDisplay }}
              </a>
            </li>
            <li class="text-ink-600">{{ SITE.location }}</li>
          </ul>
        </section>
      </div>

      <div class="mt-10 border-t border-ink-100 pt-6">
        <RouterLink to="/" class="link-arrow">
          <AppIcon name="arrow-right" :size="16" class="rotate-180" />
          Back to home
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { SITE } from "../data/site";
import { useSeo } from "../composables/useSeo";
import AppIcon from "./AppIcon.vue";

useSeo("/privacy");
</script>
