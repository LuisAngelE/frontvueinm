<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <div class="md-layout md-gutter">
      <div class="md-layout-item lg-layout-item">
        <md-content class="md-scrollbar">
          <md-card id="card">
            <md-card-header>
              <md-card-header-text>
                <h3 style="color: #ffb020" class="md-title text-center">
                  {{ property.name }}
                </h3>
              </md-card-header-text>
            </md-card-header>
            <md-tabs>
              <!-- <md-tab id="tab1" md-label="Vista 3D">
                <iframe
                  style="width: 100vh; height: 70vh"
                  allowfullscreen
                  src="https://my.matterport.com/show/?m=RsKKA9cRJnj"
                >
                </iframe>
              </md-tab> -->

              <md-tab id="tab2" md-label="Galería">
                <div
                  v-bind:id="'c' + property.id"
                  data-bs-ride="carousel"
                  v-viewer
                >
                  <b-carousel
                    :id="'carousel-' + property.id"
                    :interval="2000"
                    controls
                  >
                    <b-carousel-slide
                      v-for="(image, index) in property.images"
                      :key="index"
                      :img-src="image.url"
                      :caption="image.caption"
                    ></b-carousel-slide>
                  </b-carousel>
                </div>
              </md-tab>

              <md-tab id="tab3" md-label="Ubicación">
                <iframe
                  :srcdoc="property.address.iframe"
                  style="width: 100vh; height: 60vh"
                ></iframe>
              </md-tab>

              <md-tab id="tab4" md-label="Vista de Calle">
                <iframe
                  :src="streetViewUrl"
                  style="width: 100vh; height: 70vh"
                ></iframe>
              </md-tab>
            </md-tabs>
          </md-card>
        </md-content>
      </div>

      <div class="md-layout-item lg-layout-item">
        <b-card id="card" no-body>
          <h3 id="text">Información...</h3>

          <span class="md-title text-center" style="color: #ffb020"
            >Dirección:</span
          >
          <span class="md-subheading">
            <div class="text-center">
              <b>Calle:</b> {{ property.address.street_name }}
            </div>
            <div class="text-center">
              <b>Colonia:</b> {{ property.address.colony }}
            </div>
            <div class="text-center">
              <b>Codigo Postal:</b> {{ property.address.postal_code }}
            </div>
          </span>
          <br />

          <span class="md-title text-center" style="color: #ffb020"
            >Descripción:
          </span>
          <span class="md-subheading">
            <div class="text-center">
              <b>{{ property.description }}</b>
            </div>
          </span>
          <br />

          <span class="md-title text-center" style="color: #ffb020"
            >Precios:
          </span>
          <span class="md-subheading">
            <div class="text-center">
              <b>Tipo de operación:</b> {{ property.rules[0].name }}
            </div>
            <div class="text-center">
              <b>Precio de {{ property.rules[0].name }}:</b>
              {{ formatPrice(property.rules[0].detail.final_price) }}MXN
            </div>
          </span>
          <br />

          <span class="md-title text-center" style="color: #ffb020"
            >Amenidades:</span
          >
          <span class="md-subheading text-center">
            <md-chip md-disabled>
              <i class="fa fa-home" aria-hidden="true" id="icons"></i>
              Años antiguedad:
              {{ property.details.age }}
            </md-chip>

            <md-chip md-disabled>
              <i class="fa fa-bed" aria-hidden="true" id="icons"></i>
              Habitaciones: {{ property.details.rooms }}
            </md-chip>

            <md-chip md-disabled>
              <i class="fa fa-car" aria-hidden="true" id="icons"></i>
              {{
                property.details.parking === 1
                  ? `Estacionamiento: Si`
                  : `Estacionamiento: No`
              }}
            </md-chip>

            <md-chip md-disabled>
              <i class="fa fa-times" aria-hidden="true" id="icons"></i>

              {{
                property.details.remodel === 1
                  ? "Siendo remodelado"
                  : "Sin remodelación"
              }}
            </md-chip>

            <md-chip md-disabled>
              <i class="fa fa-binoculars" aria-hidden="true" id="icons"></i>

              Baños: {{ property.details.bathroom }}
            </md-chip>

            <md-chip md-disabled>
              <i class="fa fa-square-o" aria-hidden="true" id="icons"> </i>
              {{ property.details.size_total }}M²
            </md-chip>
          </span>

          <!-- <div class="row justify-content-center">
            <div class="col-md-2 text-center">
              <a href="https://testadmin.mibien.mx/iniciar-sesion">
                <md-button class="md-primary" id="md-button"
                  >Iniciar sesión</md-button
                >
              </a>
            </div>

            <div class="col-md-2 text-center">
              <a href="https://testadmin.mibien.mx/registrarme">
                <md-button class="md-primary" id="md-button"
                  >Regístrate</md-button
                >
              </a>
            </div>
          </div> -->
          <br />
          <div class="row justify-content-center">
            <div class="col-md-4 text-center">
              <VisitComponent :property="property.id" />
            </div>
            <div class="col-md-4 text-center">
              <md-button
                @click="clickBtn()"
                style="background-color: #49c95a; color: white"
              >
                <i class="fa fa-whatsapp" aria-hidden="true"> Whatsapp</i>
              </md-button>
            </div>
            <div class="col-md-4 text-center">
              <md-button
                @click="regresarVista1"
                style="background-color: #ffb020; color: white"
              >
                <i
                  class="fa fa-undo"
                  aria-hidden="true"
                  style="color: white"
                ></i>
                Regresar
              </md-button>
            </div>
          </div>
        </b-card>
      </div>
    </div>
  </div>
</template>

<script>
import VisitComponent from "../components/VisitComponent.vue";

export default {
  props: {
    property: Object,
  },
  components: {
    VisitComponent,
  },
  methods: {
    clickBtn() {
      window.location.href = "https://wa.me/7223682545";
    },
    formatPrice(value) {
      var formatter = new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2,
      });

      return formatter.format(value);
    },
    regresarVista1() {
      this.$emit("regresarVista1");
    },
  },
  computed: {
    streetViewUrl() {
      const iframe = this.property.address.iframe;

      const matches = iframe.match(/!2d([\d.-]+)!3d([\d.-]+)/);

      if (matches && matches.length === 3) {
        const lat = parseFloat(matches[2]);
        const lng = parseFloat(matches[1]);

        const apiKey = "AIzaSyD7HfdUOFBcaGFd3hfS-MQr4X5Qi8hTGCo";
        const streetViewBaseUrl =
          "https://www.google.com/maps/embed/v1/streetview";
        const streetViewUrl = `${streetViewBaseUrl}?key=${apiKey}&location=${lat},${lng}`;
        return streetViewUrl;
      } else {
        return "https://www.google.com/maps/embed/v1/streetview?key=AIzaSyD7HfdUOFBcaGFd3hfS-MQr4X5Qi8hTGCo&location=19.276073,-99.660444";
      }
    },
  },
};
</script>

<style lang="scss" scoped>
#md-button {
  color: #ffb020;
}
#card {
  width: 100%;
  height: 100%;
  border-radius: 25px;
}
#text {
  color: #ffb020;
  padding: 20px;
}
#icons {
  color: #ffb020;
}
</style>
