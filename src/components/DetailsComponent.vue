<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <md-dialog :md-active.sync="showDialog">
      <md-dialog-title style="color: #ffb020;"> {{ property.name }}</md-dialog-title>

      <md-tabs md-dynamic-height class="custom-tab">
        <md-tab md-label="Galería">
          <div v-bind:id="'c' + property.id" data-bs-ride="carousel"  >
            <b-carousel
              :id="'carousel-' + property.id"
              :interval="3000"
              controls
              style="width: 50%; height: 350px; display: block; margin: 0 auto"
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

        <md-tab md-label="Ubicación">
          <iframe
            :srcdoc="property.address.iframe"
            style="width: 60%; height: 350px; display: block; margin: 0 auto"
          >
          </iframe>
        </md-tab>

        <md-tab md-label="Información">
          <span class="md-title" style="color: #ffb020;">Dirección: <br /></span>
          <span class="md-subheading">
            <b>Calle:</b> {{ property.address.street_name }}
            <br />
            <b>Colonia:</b> {{ property.address.colony }}
            <br />
            <b>Codigo Postal:</b> {{ property.address.postal_code }}
            <br />
            <br />
          </span>
          <span class="md-title" style="color: #ffb020;">Descripción: <br /></span>
          <span class="md-subheading">
            {{ property.description }}
            <br />
            <br />
          </span>
          <span class="md-title" style="color: #ffb020;">Precios: <br /></span>
          <span class="md-subheading">
            <b>Tipo de operación:</b> {{ property.rules[0].name }}
            <br />
            <b>Precio de {{ property.rules[0].name }}:</b>
            {{ formatPrice(property.rules[0].detail.final_price) }}MXN
            <br />
            <br />
          </span>
          <span class="md-title" style="color: #ffb020;">Amenidades: <br></span>
          <span class="md-subheading">
            <md-chip md-disabled>
              <i class="fa fa-home" aria-hidden="true"></i>
              Años antiguedad:
              {{ property.details.age }}
            </md-chip>

            <md-chip md-disabled>
              <i class="fa fa-bed" aria-hidden="true"></i>
              Habitaciones: {{ property.details.rooms }}
            </md-chip>

            <md-chip md-disabled>
              <i class="fa fa-car" aria-hidden="true"></i>
              {{
                property.details.parking === 1
                  ? `Estacionamiento: Si`
                  : `Estacionamiento: No`
              }}
            </md-chip>

            <md-chip md-disabled>
              <img
                src="https://img.icons8.com/ios/50/null/houzz.png"
                style="height: 20px; width: 20px"
              />

              {{
                property.details.remodel === 1
                  ? "Siendo remodelado"
                  : "Sin remodelación"
              }}
            </md-chip>

            <md-chip md-disabled>
              <img
                src="https://img.icons8.com/emoji/48/null/bathtub.png"
                style="height: 15px; width: 15px"
              />
              Baños: {{ property.details.bathroom }}
            </md-chip>

            <md-chip md-disabled>
              <img
                src="https://img.icons8.com/ios-glyphs/48/null/expand--v1.png"
                style="height: 15px; width: 15px"
              />
              {{ property.details.size_total }}M²
            </md-chip>
          </span>
        </md-tab>

        <md-tab md-label="Streetview">
          <div class="iframe-container">
            <iframe
              :src="streetViewUrl"
              style="width: 100%; height: 350px"
            ></iframe>
          </div>
        </md-tab>
      </md-tabs>

      <md-dialog-actions>
        <md-button
          class="md-primary"
          @click="showDialog = false"
          style="color: #ffb020"
          >Cerrar</md-button
        >
      </md-dialog-actions>
    </md-dialog>

    <md-button
      class="md-primary"
      @click="showDialog = true"
      style="color: #ffb020"
      >Más Detalles</md-button
    >
  </div>
</template>
  
  <script>
export default {
  name: "DetailsComponent",
  data() {
    return {
      showDialog: false,
    };
  },
  methods: {
    formatPrice(value) {
      var formatter = new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2,
      });
      return formatter.format(value);
    },
  },
  props: {
    property: Object,
  },

  components: {},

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
.md-dialog >>> .md-dialog-container {
  max-width: 768px;
}

.iframe-container iframe {
  margin: 0 auto;
  display: block;
}

.custom-tab {
  color: #ffb020;
}

</style>
  