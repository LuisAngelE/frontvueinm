<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <md-dialog :md-active.sync="showDialog">
      <md-dialog-title style="color: #ffb020">
        {{ property.name }}</md-dialog-title
      >
      <md-tabs md-dynamic-height class="custom-tab">

        <!-- <md-tab md-label="Vista 3D">
          <iframe
            style="width: 100%; height: 350px"
            allowfullscreen
            src="https://my.matterport.com/show/?m=RsKKA9cRJnj"
          >
          </iframe>
        </md-tab> -->
        
        <md-tab md-label="Galería">
          <div v-viewer>
            <div v-bind:id="'c' + property.id">
              <img
                v-for="(image, index) in property.images"
                :key="index"
                :src="image.url"
                style="width: 180px; height: 180px"
              />
            </div>
          </div>
        </md-tab>

        <md-tab md-label="Ubicación">
          <div class="iframe-container">
            <iframe
              :srcdoc="property.address.iframe"
              style="
                width: 100vh;
                height: 100vh;
                overflow-x: hidden;
                overflow-y: hidden;
              "
            ></iframe>
          </div>
        </md-tab>

        <md-tab md-label="Información">
          <span class="md-title" style="color: #ffb020">Dirección: <br /></span>
          <span class="md-subheading">
            <b>Calle:</b> {{ property.address.street_name }}
            <br />
            <b>Colonia:</b> {{ property.address.colony }}
            <br />
            <b>Codigo Postal:</b> {{ property.address.postal_code }}
            <br />
            <br />
          </span>
          <span class="md-title" style="color: #ffb020"
            >Descripción: <br
          /></span>
          <span class="md-subheading">
            {{ property.description }}
            <br />
            <br />
          </span>
          <span class="md-title" style="color: #ffb020">Precios: <br /></span>
          <span class="md-subheading">
            <b>Tipo de operación:</b> {{ property.rules[0].name }}
            <br />
            <b>Precio de {{ property.rules[0].name }}:</b>
            {{ formatPrice(property.rules[0].detail.final_price) }}MXN
            <br />
            <br />
          </span>
          <span class="md-title" style="color: #ffb020"
            >Amenidades: <br
          /></span>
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

        <md-tab md-label="Vista de Calle">
          <div class="iframe-container">
            <iframe
              :src="streetViewUrl"
              style="width: 100%; height: 350px"
            ></iframe>
            <!-- <iframe
              src="https://www.google.com/maps/embed/v1/streetview?key=AIzaSyD7HfdUOFBcaGFd3hfS-MQr4X5Qi8hTGCo&location=19.12690982500213,-100.27857323750001"
              style="width: 100%; height: 350px"
            ></iframe> -->
          </div>
        </md-tab>
      </md-tabs>

      <md-dialog-actions>
        <button
          @click="showDialog = false"
          type="button"
          class="btn"
          style="background-color: #ffb020; color: white"
        >
          Cerrar
        </button>
      </md-dialog-actions>
    </md-dialog>
    <div style="text-align: center">
      <button
        @click="showDialog = true"
        type="button"
        class="btn"
        style="background-color: #ffb020; color: white"
      >
        Más Detalles
      </button>
    </div>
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
  props: {
    property: Object,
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
  computed: {
    streetViewUrl() {
      console.log(this.property, "la dataaa")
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

<style>
.iframe-container iframe {
  margin: 0 auto;
  display: block;
}

.custom-tab {
  color: #ffb020;
}
</style>
