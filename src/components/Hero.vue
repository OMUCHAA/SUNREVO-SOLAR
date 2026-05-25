<template>
  <section class="relative overflow-hidden">
    <!-- HERO IMAGE -->
    <img
      :src="hero"
      alt="Solar panels installation in Kenya"
      class="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
      :class="bgLoaded ? 'opacity-100' : 'opacity-0 scale-105'"
      width="1920"
      height="1080"
      fetchpriority="high"
      @load="bgLoaded = true"
    />

    <!-- Overlay -->
    <div class="absolute inset-0 bg-black/40"></div>

    <!-- CONTENT -->
    <div
      class="relative z-10 flex flex-col items-center justify-center min-h-[70vh] px-4 text-center"
    >
      <h1
        class="text-orange-200 font-semibold text-4xl sm:text-5xl md:text-7xl font-serif transition-all duration-1000"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        Advanced Solar Power Solutions
      </h1>

      <p
        class="font-mono text-white py-6 text-sm sm:text-xl md:text-2xl transition-all duration-1000 delay-200"
        :class="loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        SunRevo is the brand that brightens your world!
      </p>

      <router-link to="/services">
        <button
          data-aos="zoom-in"
          data-aos-duration="2500"
          class="text-white border-orange-100 border-[3px] font-semibold py-3 rounded px-4 hover:bg-orange-400 hover:text-black transition duration-300 transform hover:scale-105"
        >
          Explore Projects
        </button>
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import hero from "/images/hero2.webp"; // adjust if needed

const loaded = ref(false);
const bgLoaded = ref(false);

onMounted(() => {
  setTimeout(() => {
    loaded.value = true;
  }, 200);
});
</script>
