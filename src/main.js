import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";
import reveal from "./directives/reveal";

const app = createApp(App);

app.directive("reveal", reveal);
app.use(router);

// Wait for the initial route component so the first paint includes the full
// page. This avoids a large layout shift when the async view resolves.
router.isReady().finally(() => app.mount("#app"));
