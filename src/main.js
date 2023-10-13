import Vue from "vue";
import App from "./App.vue";

import Swal from "sweetalert2";
Vue.prototype.$swal = Swal;

import VueMaterial from "vue-material";
import "vue-material/dist/vue-material.min.css";
import "vue-material/dist/theme/default.css";
Vue.use(VueMaterial);

import { BootstrapVue, IconsPlugin } from "bootstrap-vue";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-vue/dist/bootstrap-vue.css";
Vue.use(BootstrapVue);
Vue.use(IconsPlugin);

import VueRouter from "vue-router";
Vue.use(VueRouter);

import "viewerjs/dist/viewer.css";
import VueViewer from "v-viewer";
Vue.use(VueViewer);

new Vue({
  render: (h) => h(App),
}).$mount("#app");
