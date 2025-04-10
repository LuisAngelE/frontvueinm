import Vue from "vue";
import App from "./App.vue";

// Configuración de Axios para realizar peticiones HTTP con diferentes URLs base
import axios from "axios";
Vue.prototype.$http = axios.create({
  // Produccion
  baseURL: "https://api.yocomparto.com.mx/api",

  // Test
  //baseURL: "https://testapi.yocomparto.com.mx/api",

  // Local
  //baseURL: "http://127.0.0.1:8000/api",
});

// Integración de SweetAlert2 para mostrar alertas
import Swal from "sweetalert2";
Vue.prototype.$swal = Swal;

// Integración de Vue Material para usar componentes de Material Design
import VueMaterial from "vue-material";
import "vue-material/dist/vue-material.min.css";
import "vue-material/dist/theme/default.css";
Vue.use(VueMaterial);

// Integración de BootstrapVue para componentes y estilos de Bootstrap
import { BootstrapVue, IconsPlugin } from "bootstrap-vue";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-vue/dist/bootstrap-vue.css";
Vue.use(BootstrapVue);
Vue.use(IconsPlugin);

// Configuración de Vue Router para navegación entre vistas
import VueRouter from "vue-router";
Vue.use(VueRouter);

// Integración de VueViewer para visualizar imágenes con soporte de zoom
import "viewerjs/dist/viewer.css";
import VueViewer from "v-viewer";
Vue.use(VueViewer);

// Deshabilita la advertencia de Vue sobre el entorno de producción
Vue.config.productionTip = false;

// Inicialización de la aplicación Vue
new Vue({
  render: (h) => h(App), // Renderiza el componente principal
}).$mount("#app"); // Monta la aplicación en el DOM
