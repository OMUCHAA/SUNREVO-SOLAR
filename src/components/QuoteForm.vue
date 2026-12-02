<template>
  <form
    ref="formEl"
    class="space-y-5"
    novalidate
    @submit.prevent="submitWhatsApp"
    @input="onInput"
  >
    <div class="grid gap-5 sm:grid-cols-2">
      <div>
        <label for="quote-name" class="label">
          Full name <span class="text-solar-700" aria-hidden="true">*</span>
        </label>
        <input
          id="quote-name"
          v-model="form.name"
          name="name"
          type="text"
          autocomplete="name"
          required
          maxlength="80"
          class="field"
          :class="{ 'field-error': errors.name }"
          :aria-invalid="Boolean(errors.name)"
          :aria-describedby="errors.name ? 'quote-name-error' : undefined"
          placeholder="Your name"
        />
        <p v-if="errors.name" id="quote-name-error" class="error" role="alert">
          {{ errors.name }}
        </p>
      </div>

      <div>
        <label for="quote-phone" class="label">
          Phone number <span class="text-solar-700" aria-hidden="true">*</span>
        </label>
        <input
          id="quote-phone"
          v-model="form.phone"
          name="phone"
          type="tel"
          inputmode="tel"
          autocomplete="tel"
          required
          maxlength="30"
          class="field"
          :class="{ 'field-error': errors.phone }"
          :aria-invalid="Boolean(errors.phone)"
          :aria-describedby="errors.phone ? 'quote-phone-error' : undefined"
          placeholder="+254 7xx xxx xxx"
        />
        <p v-if="errors.phone" id="quote-phone-error" class="error" role="alert">
          {{ errors.phone }}
        </p>
      </div>

      <div>
        <label for="quote-email" class="label">Email address</label>
        <input
          id="quote-email"
          v-model="form.email"
          name="email"
          type="email"
          autocomplete="email"
          maxlength="120"
          class="field"
          :class="{ 'field-error': errors.email }"
          :aria-invalid="Boolean(errors.email)"
          :aria-describedby="errors.email ? 'quote-email-error' : undefined"
          placeholder="you@example.com"
        />
        <p v-if="errors.email" id="quote-email-error" class="error" role="alert">
          {{ errors.email }}
        </p>
      </div>

      <div>
        <label for="quote-property" class="label">
          Property type <span class="text-solar-700" aria-hidden="true">*</span>
        </label>
        <select
          id="quote-property"
          v-model="form.propertyType"
          name="propertyType"
          required
          class="field"
          :class="{ 'field-error': errors.propertyType }"
          :aria-invalid="Boolean(errors.propertyType)"
          :aria-describedby="errors.propertyType ? 'quote-property-error' : undefined"
        >
          <option value="" disabled>Select property type</option>
          <option>Residential</option>
          <option>Commercial</option>
          <option>Industrial</option>
          <option>Institution</option>
          <option>Agriculture</option>
          <option>Other</option>
        </select>
        <p
          v-if="errors.propertyType"
          id="quote-property-error"
          class="error"
          role="alert"
        >
          {{ errors.propertyType }}
        </p>
      </div>

      <div>
        <label for="quote-service" class="label">Service of interest</label>
        <select
          id="quote-service"
          v-model="form.service"
          name="service"
          class="field"
        >
          <option value="">General enquiry</option>
          <option v-for="service in SERVICES" :key="service.id">
            {{ service.title }}
          </option>
        </select>
      </div>

      <div>
        <label for="quote-location" class="label">
          Project location <span class="text-solar-700" aria-hidden="true">*</span>
        </label>
        <input
          id="quote-location"
          v-model="form.location"
          name="location"
          type="text"
          autocomplete="address-level2"
          required
          maxlength="100"
          class="field"
          :class="{ 'field-error': errors.location }"
          :aria-invalid="Boolean(errors.location)"
          :aria-describedby="errors.location ? 'quote-location-error' : undefined"
          placeholder="Town or county"
        />
        <p
          v-if="errors.location"
          id="quote-location-error"
          class="error"
          role="alert"
        >
          {{ errors.location }}
        </p>
      </div>
    </div>

    <div>
      <label for="quote-message" class="label">Project details</label>
      <textarea
        id="quote-message"
        v-model="form.message"
        name="message"
        rows="4"
        maxlength="1200"
        class="field resize-y"
        placeholder="Tell us about your energy needs, roof or site, and any timelines."
      />
      <p class="help">
        Optional, but the more you share, the more useful our first response can be.
      </p>
    </div>

    <div>
      <label
        for="quote-consent"
        class="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-700"
      >
        <input
          id="quote-consent"
          v-model="form.consent"
          name="consent"
          type="checkbox"
          required
          class="mt-0.5 h-4 w-4 shrink-0 rounded border-ink-300 text-solar-600 focus:ring-solar-500"
          :aria-invalid="Boolean(errors.consent)"
          :aria-describedby="errors.consent ? 'quote-consent-error' : undefined"
        />
        <span>
          I agree to be contacted by SunRevo about this enquiry. See our
          <RouterLink
            to="/privacy"
            class="font-semibold text-ink-950 underline underline-offset-2 hover:text-solar-700"
          >
            privacy policy</RouterLink
          >.
        </span>
      </label>
      <p v-if="errors.consent" id="quote-consent-error" class="error" role="alert">
        {{ errors.consent }}
      </p>
    </div>

    <div class="flex flex-col gap-3 sm:flex-row">
      <button type="submit" class="btn btn-primary flex-1">
        <AppIcon name="whatsapp" :size="18" />
        Send via WhatsApp
      </button>
      <button
        type="button"
        class="btn btn-outline flex-1"
        @click="submitEmail"
      >
        <AppIcon name="mail" :size="18" />
        Send by email
      </button>
    </div>

    <p class="text-xs leading-relaxed text-ink-500">
      Submitting opens WhatsApp or your email app with your details. Nothing is
      stored on this website. We aim to respond within 24 hours.
    </p>

    <div
      v-if="status"
      class="rounded-lg border p-4 text-sm"
      :class="statusClasses"
      :role="statusType === 'error' ? 'alert' : 'status'"
      aria-live="polite"
    >
      <p class="font-medium">{{ status }}</p>
      <a
        v-if="fallbackUrl"
        :href="fallbackUrl"
        :target="fallbackExternal ? '_blank' : undefined"
        :rel="fallbackExternal ? 'noopener noreferrer' : undefined"
        class="mt-2 inline-flex font-bold underline underline-offset-2"
      >
        Open the request manually
      </a>
    </div>
  </form>
</template>

<script setup>
import { computed, nextTick, reactive, ref } from "vue";
import { SERVICES, SITE } from "../data/site";
import AppIcon from "./AppIcon.vue";

const formEl = ref(null);
const status = ref("");
const statusType = ref("success");
const fallbackUrl = ref("");
const fallbackExternal = ref(false);

const form = reactive({
  name: "",
  phone: "",
  email: "",
  propertyType: "",
  service: "",
  location: "",
  message: "",
  consent: false,
});

const errors = reactive({});

const statusClasses = computed(() => {
  if (statusType.value === "error") {
    return "border-red-200 bg-red-50 text-red-700";
  }

  if (statusType.value === "info") {
    return "border-solar-200 bg-solar-50 text-solar-900";
  }

  return "border-leaf-500/30 bg-leaf-500/10 text-leaf-700";
});

function validate() {
  const nextErrors = {};
  const digits = form.phone.replace(/\D/g, "");

  if (form.name.trim().length < 2) {
    nextErrors.name = "Please enter your name.";
  }

  if (digits.length < 9) {
    nextErrors.phone = "Enter a phone number we can reach you on.";
  }

  if (
    form.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
  ) {
    nextErrors.email = "Enter a valid email address.";
  }

  if (!form.propertyType) {
    nextErrors.propertyType = "Select the type of property.";
  }

  if (!form.location.trim()) {
    nextErrors.location = "Tell us where the project is located.";
  }

  if (!form.consent) {
    nextErrors.consent = "Please confirm we can contact you about this enquiry.";
  }

  Object.keys(errors).forEach((key) => delete errors[key]);
  Object.assign(errors, nextErrors);

  return Object.keys(nextErrors).length === 0;
}

async function focusFirstError() {
  await nextTick();
  const first = Object.keys(errors)[0];
  if (!first) return;
  formEl.value?.querySelector(`[name="${first}"]`)?.focus();
}

function buildMessage() {
  return [
    "Solar quote request — SunRevo",
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    form.email.trim() ? `Email: ${form.email.trim()}` : null,
    `Property type: ${form.propertyType}`,
    form.service ? `Service: ${form.service}` : null,
    `Location: ${form.location.trim()}`,
    form.message.trim() ? `Details: ${form.message.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

function setErrorStatus() {
  statusType.value = "error";
  status.value = "Please check the highlighted fields and try again.";
  fallbackUrl.value = "";
}

async function submitWhatsApp() {
  if (!validate()) {
    setErrorStatus();
    await focusFirstError();
    return;
  }

  const message = buildMessage();
  const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  fallbackUrl.value = url;
  fallbackExternal.value = true;

  const popup = window.open(url, "_blank");

  if (popup) {
    popup.opener = null;
    statusType.value = "success";
    status.value =
      "WhatsApp should open with your request. If it did not, use the link below or call us directly.";
  } else {
    statusType.value = "info";
    status.value =
      "Your browser blocked the WhatsApp window. Use the link below to open your request.";
  }
}

async function submitEmail() {
  if (!validate()) {
    setErrorStatus();
    await focusFirstError();
    return;
  }

  const message = buildMessage();
  const url = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Solar quote request — ${form.name.trim()}`,
  )}&body=${encodeURIComponent(message)}`;

  fallbackUrl.value = url;
  fallbackExternal.value = false;
  statusType.value = "success";
  status.value =
    "Your email app should open with the request. If it did not, use the link below.";

  window.location.href = url;
}

function onInput(event) {
  const name = event.target?.name;
  if (name && errors[name]) delete errors[name];

  if (status.value) {
    status.value = "";
    fallbackUrl.value = "";
  }
}
</script>
