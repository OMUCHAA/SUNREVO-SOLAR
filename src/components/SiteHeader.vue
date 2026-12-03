<template>
  <!-- Utility bar -->
  <aside class="bg-ink-950 text-ink-200" aria-label="Contact information">
    <div
      class="container-x flex min-h-[2.25rem] flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5 text-[0.7rem] sm:text-xs"
    >
      <div class="flex items-center gap-4 sm:gap-6">
        <a
          :href="SITE.phoneHref"
          class="inline-flex items-center gap-2 transition-colors hover:text-white"
        >
          <AppIcon name="phone" :size="14" />
          <span>{{ SITE.phoneDisplay }}</span>
        </a>
        <a
          :href="`mailto:${SITE.email}`"
          class="hidden items-center gap-2 transition-colors hover:text-white sm:inline-flex"
        >
          <AppIcon name="mail" :size="14" />
          <span>{{ SITE.email }}</span>
        </a>
      </div>

      <div class="flex items-center gap-4 sm:gap-6">
        <span class="hidden items-center gap-2 md:inline-flex">
          <AppIcon name="pin" :size="14" />
          {{ SITE.location }}
        </span>
        <span class="inline-flex items-center gap-2">
          <AppIcon name="clock" :size="14" />
          {{ SITE.hours }}
        </span>
      </div>
    </div>
  </aside>

  <!-- Main navigation -->
  <header
    class="sticky top-0 z-40 border-b border-ink-100 bg-white/95 backdrop-blur-md"
  >
    <div
      class="container-x flex h-[4.5rem] items-center justify-between gap-4 lg:h-20"
    >
        <RouterLink
          to="/"
          class="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-500 focus-visible:ring-offset-2"
          aria-label="SunRevo Power Systems home"
        >
          <img
            :src="asset(SITE.logo)"
            :srcset="`${asset(SITE.logoSmall)} 160w, ${asset(SITE.logo)} 320w`"
            sizes="(min-width: 1024px) 100px, 82px"
            alt="SunRevo Power Systems"
            width="320"
            height="141"
            class="h-9 w-auto sm:h-10 lg:h-11"
          />
        </RouterLink>

        <nav aria-label="Primary" class="hidden lg:block">
          <ul class="flex items-center gap-1">
            <li v-for="item in NAV" :key="item.to">
              <RouterLink
                :to="item.to"
                class="relative inline-flex min-h-[2.75rem] items-center rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors"
                :class="
                  isActive(item.to)
                    ? 'text-ink-950'
                    : 'text-ink-600 hover:bg-sand-50 hover:text-ink-950'
                "
                :aria-current="isActive(item.to) ? 'page' : undefined"
              >
                {{ item.label }}
                <span
                  v-if="isActive(item.to)"
                  class="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-solar-400"
                  aria-hidden="true"
                />
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div class="flex items-center gap-2">
          <RouterLink
            to="/inquire"
            class="btn btn-primary hidden lg:inline-flex"
          >
            Get a quote
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>

          <button
            ref="menuButton"
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-ink-200 text-ink-900 transition hover:bg-sand-50 lg:hidden"
            :aria-expanded="mobileOpen"
            aria-controls="mobile-menu"
            :aria-label="mobileOpen ? 'Close navigation menu' : 'Open navigation menu'"
            @click="toggleMenu"
          >
            <AppIcon :name="mobileOpen ? 'close' : 'menu'" :size="22" />
          </button>
        </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="mobileOpen"
        id="mobile-menu"
        ref="panel"
        class="fixed inset-0 z-[70] lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div
          class="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
          @click="closeMenu"
        />

        <div
          class="drawer-panel absolute inset-y-0 right-0 flex w-[min(92vw,25rem)] flex-col overflow-y-auto bg-ink-950 text-white shadow-2xl"
        >
          <div class="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <RouterLink
              to="/"
              class="flex items-center rounded-lg"
              aria-label="SunRevo Power Systems home"
              @click="closeMenu"
            >
              <img
                :src="asset(SITE.logoLight)"
                :srcset="`${asset(SITE.logoLightSmall)} 160w, ${asset(SITE.logoLight)} 320w`"
                sizes="90px"
                alt="SunRevo Power Systems"
                width="320"
                height="141"
                class="h-9 w-auto"
              />
            </RouterLink>

            <button
              ref="closeButton"
              type="button"
              class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition hover:bg-white/10"
              aria-label="Close navigation menu"
              @click="closeMenu"
            >
              <AppIcon name="close" :size="22" />
            </button>
          </div>

          <nav aria-label="Mobile primary" class="flex-1 px-5 py-4">
            <ul>
              <li v-for="item in NAV" :key="item.to">
                <RouterLink
                  :to="item.to"
                  class="flex min-h-[3.25rem] items-center justify-between border-b border-white/10 py-3 text-lg font-semibold transition-colors"
                  :class="isActive(item.to) ? 'text-solar-300' : 'text-white hover:text-solar-300'"
                  :aria-current="isActive(item.to) ? 'page' : undefined"
                  @click="closeMenu"
                >
                  {{ item.label }}
                  <AppIcon name="arrow-up-right" :size="18" />
                </RouterLink>
              </li>
            </ul>

            <div class="mt-6 space-y-3">
              <a
                :href="SITE.phoneHref"
                class="flex items-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                <AppIcon name="phone" :size="18" class="text-solar-300" />
                {{ SITE.phoneDisplay }}
              </a>
              <a
                :href="`mailto:${SITE.email}`"
                class="flex items-center gap-3 rounded-lg border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                <AppIcon name="mail" :size="18" class="text-solar-300" />
                {{ SITE.email }}
              </a>
              <p class="flex items-center gap-3 px-4 text-sm text-ink-300">
                <AppIcon name="pin" :size="18" class="text-solar-300" />
                {{ SITE.location }} · Serving clients across Kenya
              </p>
            </div>
          </nav>

          <div class="border-t border-white/10 p-5">
            <RouterLink
              to="/inquire"
              class="btn btn-primary w-full"
              @click="closeMenu"
            >
              Request a solar quote
              <AppIcon name="arrow-right" :size="16" />
            </RouterLink>
            <a
              :href="whatsappLink"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost-light mt-3 w-full"
            >
              <AppIcon name="whatsapp" :size="18" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { asset, NAV, SITE } from "../data/site";
import AppIcon from "./AppIcon.vue";

const route = useRoute();
const mobileOpen = ref(false);
const menuButton = ref(null);
const closeButton = ref(null);
const panel = ref(null);
let lastFocused = null;

const whatsappLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello SunRevo, I would like to enquire about a solar solution.",
)}`;

const isActive = (path) =>
  path === "/" ? route.path === "/" : route.path.startsWith(path);

function lockScroll(lock) {
  if (typeof document === "undefined") return;

  if (lock) {
    lastFocused = document.activeElement;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  } else {
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
    lastFocused?.focus?.();
  }
}

async function toggleMenu() {
  mobileOpen.value = !mobileOpen.value;
  lockScroll(mobileOpen.value);

  if (mobileOpen.value) {
    await nextTick();
    closeButton.value?.focus();
  }
}

function closeMenu() {
  if (!mobileOpen.value) return;
  mobileOpen.value = false;
  lockScroll(false);
}

function onKeydown(event) {
  if (!mobileOpen.value) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu();
    return;
  }

  if (event.key !== "Tab" || !panel.value) return;

  const focusable = Array.from(
    panel.value.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => element.offsetParent !== null);

  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

watch(
  () => route.fullPath,
  () => {
    if (mobileOpen.value) closeMenu();
  },
);

onMounted(() => window.addEventListener("keydown", onKeydown));

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
  if (mobileOpen.value) lockScroll(false);
});
</script>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-active .drawer-panel,
.drawer-leave-active .drawer-panel {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer-enter-from .drawer-panel,
.drawer-leave-to .drawer-panel {
  transform: translateX(100%);
}
</style>
