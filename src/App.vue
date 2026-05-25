<template>
  <TelBar />
  <NavBar />
  <RouterView />
  <a
    v-show="show"
    href="https://wa.me/254780818238"
    target="_blank"
    class="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl transition-all duration-300"
  >
    <i class="fa-brands fa-whatsapp text-3xl"></i>
  </a>
  <Footer />
</template>

<script setup>
import TelBar from "./components/TelBar.vue";
import NavBar from "./components/NavBar.vue";
import Footer from "./components/Footer.vue";

import { ref, onMounted, onUnmounted } from "vue";

const show = ref(false);

const handleScroll = () => {
  show.value = window.scrollY > 50;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
