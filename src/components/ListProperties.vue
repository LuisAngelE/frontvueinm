<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <div class="md-layout md-content md-scrollbar">
      <div v-for="prop in theprop" :key="prop.id">
        <md-card>
          <div class="slide-container">
            <b-carousel
              :id="'carousel' + prop.id"
              v-viewer
              :interval="2000"
              controls
              indicators
              background="#ababab"
              style="text-shadow: 1px 1px 2px #ffb020"
            >
              <b-carousel-slide
                v-for="(image, index) in prop.images"
                :key="index"
              >
                <template #img>
                  <img
                    class="d-block img-fluid w-100"
                    style="width: 100%; height: 250px"
                    :src="image.url"
                    alt="image slot"
                  />
                </template>
              </b-carousel-slide>
            </b-carousel>
          </div>
          
          <div class="text-center">
            <span class="md-subheading">
              <b style="color: #ffb020">
                {{ prop.name }}
              </b>
            </span>
          </div>

          <div style="margin-left: 20px">
            <span class="md-subheading">
              <i
                class="fa fa-map-marker"
                aria-hidden="true"
                style="color: #ffb020"
              ></i>
              {{ prop.address.street_name }}
            </span>

            <div style="display: block; margin-bottom: 10px">
              <md-chip md-static>
                <i
                  class="fa fa-key"
                  aria-hidden="true"
                  style="color: #ffb020"
                ></i>

                {{ prop.rules[0].name }}
              </md-chip>

              <md-chip md-static>
                <i
                  class="fa fa-money"
                  aria-hidden="true"
                  style="color: #ffb020"
                ></i>
                {{ formatPrice(prop.rules[0].detail.final_price) }}MXN
              </md-chip>
            </div>

            <div style="display: block; margin-bottom: 10px">
              <md-chip md-static>
                <i
                  class="fa fa-home"
                  aria-hidden="true"
                  style="color: #ffb020"
                ></i>
                {{ prop.category.name }}
              </md-chip>

              <md-chip md-static>
                <i
                  class="fa fa-square-o"
                  aria-hidden="true"
                  style="color: #ffb020"
                >
                </i>
                {{ prop.details.size_total }}M²
              </md-chip>
            </div>
            <div>
              <md-chip md-static>
                <i
                  class="fa fa-user"
                  aria-hidden="true"
                  style="color: #ffb020"
                ></i>
                Propietario:
                {{ prop.owner.name }}
              </md-chip>
            </div>
          </div>
          <br />
          <md-card-expand>
            <div class="button-container">
              <md-button
                @click="abrirNuevaVista(prop)"
                style="background-color: #ffb020; color: white"
              >
                Más Detalles
              </md-button>
              <VisitComponent :property="prop.id" />
            </div>

            <div class="button-container">
              <a :href="'https://wa.me/' + prop.owner.phone_number">
                <md-button style="background-color: #49c95a; color: white">
                  <i class="fa fa-whatsapp" aria-hidden="true"></i>
                  Whatsapp
                </md-button>
              </a>
            </div>
          </md-card-expand>
        </md-card>
      </div>
    </div>
    <div class="text-center">
      <div>
        <a href="https://admin.yocomparto.com.mx/iniciar-sesion">
          <button
            type="button"
            class="btn btn-outline-warning me-md-4"
            disabled
            style="color: #ffb020"
          >
            Iniciar sesión
          </button>
        </a>
        <a href="https://admin.yocomparto.com.mx/registrarme">
          <button
            type="button"
            class="btn"
            style="background-color: #ffb020; color: white"
          >
            Crear Cuenta
          </button>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import VisitComponent from "../components/VisitComponent.vue";

export default {
  name: "ListProperties",
  data() {
    return {
      properties: null,
    };
  },
  components: {
    VisitComponent,
  },
  props: {
    theprop: null,
  },
  methods: {
    abrirNuevaVista(property) {
      this.$emit("openNewView", property);
    },
    formatPrice(value) {
      var formatter = new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2,
      });
      return formatter.format(value);
    },
  },
};
</script>

<style>
.md-content {
  max-width: 100vh;
  max-height: 100vh;
  overflow: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.md-card {
  width: 300px;
  height: 600px;
  margin: 4px;
  display: inline-block;
  vertical-align: top;
  border-radius: 10%;
}

.button-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.slide-container {
  width: 300px;
  margin: 0 auto;
}
</style>
