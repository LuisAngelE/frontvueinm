<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <md-button
      @click="showDialog = true"
      style="background-color: #ae445a; color: white"
    >
      Agendar una visita
    </md-button>
    <md-dialog :md-active.sync="showDialog">
      <md-dialog-title class="text-center" style="color: #ffb020"
        >Datos de contacto<br />En breve nos pondremos en contacto contigo para
        agendar tu visita</md-dialog-title
      >
      <form @submit.prevent="validateForm">
        <md-content class="md-scrollbar">
          <md-tab>
            <md-field>
              <label>Nombre(s):</label>
              <md-input v-model="name" type="text" md-autogrow></md-input>
            </md-field>

            <md-field>
              <label>Apellido(s):</label>
              <md-input v-model="last_name" type="last_name" md-autogrow></md-input>
            </md-field>

            <md-field>
              <label>Teléfono:</label>
              <md-input v-model="phone" type="tel" md-autogrow></md-input>
            </md-field>

            <md-field>
              <label>Correo Electrónico:</label>
              <md-input v-model="email" type="email" md-autogrow></md-input>
            </md-field>

            <!-- <md-field>
              <md-input
                v-model="datetime"
                type="datetime-local"
                md-autogrow
              ></md-input>
            </md-field> -->

            <md-field>
              <label>Mensaje:</label>
              <md-textarea
                v-model="message"
                type="text"
                md-autogrow
              ></md-textarea>
            </md-field>

            <div class="d-flex justify-content-center">
              <md-button
                style="background-color: #ff0000; color: white"
                @click="showDialog = false"
              >
                Cancelar
              </md-button>
              <md-button
                type="submit"
                style="background-color: #ffb020; color: white"
              >
                Enviar
              </md-button>
            </div>
          </md-tab>
        </md-content>
      </form>
    </md-dialog>
  </div>
</template>

<script>
import Swal from "sweetalert2";

export default {
  props: {
    property: null,
  },
  data() {
    return {
      showDialog: false,
      name: null,
      last_name: null,
      message: null,
      datetime: null,
      phone: null,
      email: null,
      property_id: this.property,
    };
  },
  methods: {
    validateForm: function (e) {
      e.preventDefault();
      if (!this.name) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 4000,
          title: "Oops...",
          text: "Debes agregar el nombre!",
          icon: "error",
        });
      }
      if (!this.last_name) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 4000,
          title: "Oops...",
          text: "Debes agregar el apellido!",
          icon: "error",
        });
      }
      if (!this.phone) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 4000,
          title: "Oops...",
          text: "Debes agregar el telefono!",
          icon: "error",
        });
      }
      if (this.phone && this.phone.length < 10) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 3000,
          title: "Oops...",
          text: "El Telefono debe ser mayor de 10 caracteres",
          icon: "error",
        });
      }
      if (!this.email) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 4000,
          title: "Oops...",
          text: "Debes agregar el email! Deben ser mas de 5 caracteres",
          icon: "error",
        });
      }
      if (this.email && this.email.length < 5) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 3000,
          title: "Oops...",
          text: "El email debe ser mayor de 5 caracteres",
          icon: "error",
        });
      }
      // if (!this.datetime) {
      //   return Swal.fire({
      //     showConfirmButton: false,
      //     timer: 3000,
      //     title: "Oops..",
      //     text: "Debes agregar la fecha de tu cita",
      //     icon: "error",
      //   });
      // }
      if (!this.message) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 3000,
          title: "Oops..",
          text: "Debes agregar tu asunto ha atender",
          icon: "error",
        });
      }
      this.$http
        .post("/property/book", {
          name: this.name,
          last_name: this.last_name,
          message: this.message,
          datetime: this.datetime,
          phone: this.phone,
          email: this.email,
          property_id: this.property_id,
        })
        .then(() => {
          Swal.fire({
            icon: "success",
            title: "Bien hecho",
            text: "¡Tu cita se ha registrado con éxito! Muy Pronto nos pondremos en contacto contigo",
          }).then((result) => {
            if (result.value) {
              this.name = "";
              this.last_name = "";
              this.message = "";
              this.datetime = "";
              this.phone = "";
              this.email = "";
              window.location.reload();
            }
          });
        })
        .catch((error) => {
          if (
            error.response &&
            error.response.data &&
            error.response.data.message
          ) {
            Swal.fire({
              title: "Error",
              text: error.response.data.message,
              icon: "error",
            });
          } else {
            Swal.fire({
              title: "Error",
              text: "Hubo un problema al procesar la solicitud.",
              icon: "error",
            });
          }
          console.error(error);
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.md-content {
  max-width: 800px;
  max-height: 400px;
  overflow: auto;
}
</style>
