import {
  createRouter,
  createWebHistory,
  START_LOCATION,
} from "vue-router";

const Home = () => import("./components/Home.vue");
const AboutUs = () => import("./components/AboutUs.vue");
const Services = () => import("./components/Services.vue");
const Projects = () => import("./components/Projects.vue");
const Contact = () => import("./components/Contact.vue");
const Inquire = () => import("./components/Inquire.vue");
const Privacy = () => import("./components/Privacy.vue");
const NotFound = () => import("./components/NotFound.vue");

const routes = [
  {
    name: "Home",
    component: Home,
    path: "/",
  },
  {
    name: "AboutUs",
    component: AboutUs,
    path: "/about",
  },
  {
    name: "Services",
    component: Services,
    path: "/services",
  },
  {
    name: "Projects",
    component: Projects,
    path: "/projects",
  },
  {
    name: "Contact",
    component: Contact,
    path: "/contact",
  },
  {
    name: "Inquire",
    component: Inquire,
    path: "/inquire",
  },
  {
    name: "Privacy",
    component: Privacy,
    path: "/privacy",
  },
  {
    name: "NotFound",
    component: NotFound,
    path: "/:pathMatch(.*)*",
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;

    if (to.hash) {
      return {
        el: to.hash,
        top: 96,
        behavior: "smooth",
      };
    }

    // The browser is already at the correct position on the first load.
    // Scrolling here forces an unnecessary synchronous layout.
    if (from === START_LOCATION) return false;

    return { top: 0 };
  },
});

export default router;
