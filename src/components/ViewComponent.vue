<!-- 
  Componente Vue.js que muestra los detalles de una propiedad, incluyendo su descripción, precios, características y ubicación. 
  - Incluye un carrusel de imágenes, vistas en 3D y ubicación mediante iframes.
  - Muestra información como antigüedad, habitaciones, estacionamiento, remodelación, baños, y más en chips con iconos.
  - Presenta detalles de la ubicación como calle, colonia, código postal, estado, municipio y números de edificio e interior.
  - Permite descargar una ficha técnica en PDF de la propiedad y contactar al propietario a través de un botón que redirige a WhatsApp.
  - Se integra con SweetAlert2 para mostrar alertas de éxito o error durante la descarga del PDF.
 -->
<template>
  <div>
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css" />
    <div class="md-layout md-gutter">
      <div class="md-layout-item lg-layout-item">
        <md-content class="md-scrollbar">
          <md-card id="card">
            <md-card-header>
              <md-card-header-text>
                <h3 style="color: #ffb020" class="md-title text-center">
                  <b>
                    {{ property.name }}
                  </b>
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
                <b-carousel :id="'carousel' + property.id" v-viewer :interval="0" controls indicators
                  background="#ababab" style="text-shadow: 1px 1px 2px #ffb020">
                  <b-carousel-slide v-for="(image, index) in property.images" :key="index">
                    <template #img>
                      <img class="d-block img-fluid w-100" style="width: 100%; height: 80vh" :src="image.url"
                        alt="image slot" />
                    </template>
                  </b-carousel-slide>
                </b-carousel>
              </md-tab>

              <md-tab id="tab3" md-label="Ubicación">
                <iframe :srcdoc="property.address.iframe" style="width: 100%; height: 80vh"></iframe>
              </md-tab>

              <md-tab id="tab4" md-label="Vista de Calle">
                <iframe :src="streetViewUrl" style="width: 100%; height: 80vh"></iframe>
              </md-tab>
            </md-tabs>
          </md-card>
        </md-content>
      </div>

      <div class="md-layout-item lg-layout-item">
        <b-card id="card" no-body>
          <br />

          <h4 class="text-center" style="color: #ffb020">
            <b> Detalles generales: </b>
          </h4>
          <h6 class="text-center">
            <b>Descripción:</b> <br />
            {{ property.description }}
          </h6>

          <br />

          <h4 class="text-center" style="color: #ffb020">
            <b>Precios:</b>
          </h4>
          <h6 class="text-center" style="color: black">
            <b>Tipo de operación:</b> {{ property.rules[0].name }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>Precio de: {{ property.rules[0].name }} </b>
            {{ formatPrice(property.rules[0].detail.final_price) }} MXN
          </h6>

          <br />

          <h4 class="text-center" style="color: #ffb020">
            <b>Amenidades:</b>
          </h4>
          <span class="md-subheading text-center">
            <md-chip md-disabled>
              <i class="fa fa-home" aria-hidden="true" id="icons"></i>
              <b>
                Años antiguedad:
                {{ property.details.age }}
              </b>
            </md-chip>
            <md-chip md-disabled>
              <i class="fa fa-bed" aria-hidden="true" id="icons"></i>
              <b> Habitaciones: {{ property.details.rooms }} </b>
            </md-chip>
            <md-chip md-disabled>
              <i class="fa fa-car" aria-hidden="true" id="icons"></i>
              <b>
                {{
                  property.details.parking === 1
                    ? `Estacionamiento: Si`
                    : `Estacionamiento: No`
                }}
              </b>
            </md-chip>
            <md-chip md-disabled>
              <i class="fa fa-times" aria-hidden="true" id="icons"></i>
              <b>
                {{
                  property.details.remodel === 1
                    ? "Siendo remodelado"
                    : "Sin remodelación"
                }}
              </b>
            </md-chip>
            <md-chip md-disabled>
              <i class="fa fa-binoculars" aria-hidden="true" id="icons"></i>
              <b> Baños: {{ property.details.bathroom }} </b>
            </md-chip>
            <md-chip md-disabled>
              <i class="fa fa-binoculars" aria-hidden="true" id="icons"></i>
              <b> Medios Baños: {{ property.details.half_bath }} </b>
            </md-chip>
            <md-chip md-disabled>
              <i class="fa fa-square-o" aria-hidden="true" id="icons"> </i>
              <b>Metros Totales: {{ property.details.size_total }}M² </b>
            </md-chip>
            <md-chip md-disabled>
              <i class="fa fa-square-o" aria-hidden="true" id="icons"> </i>
              <b>Metros Construidos: {{ property.details.size }}M</b>
            </md-chip>
          </span>

          <br />

          <h4 class="text-center" style="color: #ffb020">
            <b>Ubicación:</b>
          </h4>
          <h6 class="text-center" style="color: black">
            <b>Calle:</b> {{ property.address.street_name }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>Colonia:</b> {{ property.address.colony }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>Codigo Postal:</b> {{ property.address.postal_code }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>Estado:</b> {{ property.address.state.name }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>Municipio:</b> {{ property.address.municipality.name }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>No.Ext:</b> {{ property.address.number_building }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>No.Int:</b> {{ property.address.number_int }}
          </h6>

          <br />

          <h4 class="text-center" style="color: #ffb020">
            <b>Contacto:</b>
          </h4>
          <h6 class="text-center" style="color: black">
            <b>Nombre:</b> {{ property.owner.name }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>Correo Electronico:</b> {{ property.owner.email }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>Numero de Telefono:</b> {{ property.owner.phone_number }}
          </h6>
          <h6 class="text-center" style="color: black">
            <b>Apellido:</b> {{ property.owner.last_name }}
          </h6>

          <br />

          <div v-if="property && property.user_inm">
            <h4 class="text-center" style="color: #ffb020">
              <b>Asesor:</b>
            </h4>
            <h6 class="text-center" style="color: black">
              <b>Nombre:</b> {{ property.user_inm.name }}
            </h6>
            <h6 class="text-center" style="color: black">
              <b>Correo Electronico:</b> {{ property.user_inm.email }}
            </h6>
            <h6 class="text-center" style="color: black">
              <b>Numero de Telefono:</b> {{ property.user_inm.phone_number }}
            </h6>
            <h6 class="text-center" style="color: black">
              <b>Apellido:</b> {{ property.user_inm.last_name }}
            </h6>
          </div>

          <br />

          <div v-if="
            property.aditional_properties.some((aditional) => aditional.name)
          ">
            <h4 class="text-center" style="color: #ffb020">
              <b> Servicios agregados de la propiedad:</b>
            </h4>
            <div v-for="(aditional, index) in property.aditional_properties" :key="index">
              <h6 class="text-center" style="color: black" v-if="aditional.name">
                <b>{{ aditional.name }}</b>
              </h6>
            </div>
          </div>
          <div class="row justify-content-center">
            <div class="col-md-4 text-center">
              <BookComponent :property="property" />
            </div>
          </div>

          <div class="row justify-content-center">
            <div class="col-md-4 text-center">
              <md-button @click="downloadPDF" style="background-color: #ffb734; color: black">
                Descargar Ficha Técnica
              </md-button>
            </div>
          </div>

          <div class="row justify-content-center">
            <div class="col-md-4 text-center">
              <md-button @click="regresarVista1" style="background-color: #ffb734; color: black">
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
import Swal from "sweetalert2";
import BookComponent from "../components/BookComponent.vue";

export default {
  props: {
    property: Object,
  },
  components: {
    BookComponent,
  },
  methods: {
    downloadPDF() {
      const propertyId = this.property.id;
      this.$http
        .get(`/generatePDF/${propertyId}`, { responseType: "blob" })
        .then((response) => {
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", "ficha_tecnica.pdf");
          document.body.appendChild(link);
          link.click();
          Swal.fire({
            title: "¡Descarga Completa!",
            text: "La ficha técnica se ha descargado exitosamente.",
            icon: "success",
            confirmButtonText: "Aceptar",
          });
        })
        .catch((error) => {
          console.error("Error al generar PDF:", error);
          Swal.fire({
            title: "Error",
            text: "Hubo un problema al generar la ficha técnica. Por favor, inténtalo de nuevo.",
            icon: "error",
            confirmButtonText: "Aceptar",
          });
        });
    },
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
