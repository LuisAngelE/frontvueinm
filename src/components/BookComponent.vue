<!-- 
  Componente que permite a los usuarios enviar sus datos de contacto para ser contactados por un agente inmobiliario.

  Funcionalidad:
  - Muestra un formulario dentro de un cuadro de diálogo con campos para "Nombre", "Apellido", "Teléfono", "Correo Electrónico" y "Mensaje".
  - Al enviar el formulario, se valida que todos los campos estén completos y correctos.
  - Si la validación es exitosa, se envían los datos al servidor, y si ocurre un error, se muestra una alerta con el mensaje correspondiente.

  Propiedades:
  - `property`: La propiedad sobre la que el usuario está mostrando interés, pasada como prop al componente.

  Este componente facilita la recolección de información de contacto para seguir con el proceso de venta o alquiler. -->

<template>
  <div>
    <md-dialog :md-active.sync="showDialog">
      <md-dialog-title class="text-center" style="color: #e99b00">
        Déjanos tus datos de contacto <br />
        Un agente te contactará pronto. . .
      </md-dialog-title>
      <form @submit.prevent="validateForm">
        <md-tabs md-dynamic-height>
          <md-tab md-label="Datos de contacto:">
            <div class="md-layout md-gutter md-alignment-center">
              <div class="md-layout-item md-medium-size-33 md-small-size-50 md-xsmall-size-100">
                <md-field>
                  <label>Nombre(s):</label>
                  <md-input v-model="name" type="text" md-autogrow></md-input>
                </md-field>
              </div>
              <div class="md-layout-item md-medium-size-33 md-small-size-50 md-xsmall-size-100">
                <md-field>
                  <label>Apellido(s):</label>
                  <md-input v-model="last_name" type="text" md-autogrow></md-input>
                </md-field>
              </div>
            </div>
            <p>
              <md-field>
                <label>Teléfono:</label>
                <md-input v-model="phone" type="number" md-autogrow></md-input>
              </md-field>
            </p>
            <p>
              <md-field>
                <label>Correo Electrónico:</label>
                <md-input v-model="email" type="email" md-autogrow></md-input>
              </md-field>
            </p>
            <p>
              <md-field>
                <label>Deja tu Mensaje:</label>
                <md-textarea v-model="message" type="text"></md-textarea>
              </md-field>
            </p>
          </md-tab>
        </md-tabs>

        <md-dialog-actions>
          <md-button style="background-color: #ff0000; color: black" @click="showDialog = false">
            Cancelar
          </md-button>
          <md-button type="submit" style="background-color: #ffb734; color: black">
            Enviar
          </md-button>
        </md-dialog-actions>
      </form>
    </md-dialog>

    <md-button style="background-color: #ffb734; color: black" @click="showDialog = true">Me Interesa</md-button>
  </div>
</template>

<script>
import Swal from "sweetalert2";

export default {
  data() {
    return {
      showDialog: false,
      name: null,
      last_name: null,
      message:
        "¡Hola! Estoy interesado en su propiedad: " +
        this.property.name +
        this.property.id,
      phone: null,
      email: null,
      property_id: this.property.id,
    };
  },
  props: {
    property: {},
  },
  methods: {
    validateForm: function (e) {
      e.preventDefault();
      if (!this.name) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 3000,
          title: "Oops...",
          text: "Debes agregar tu nombre!",
          icon: "error",
        });
      }
      if (!this.last_name) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 3000,
          title: "Oops...",
          text: "Debes agregar tu apellido!",
          icon: "error",
        });
      }
      if (!this.phone) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 3000,
          title: "Oops...",
          text: "Debes agregar tu telefono!",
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
          timer: 3000,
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
          phone: this.phone,
          email: this.email,
          property_id: this.property_id,
        })
        .then(() => {
          Swal.fire({
            icon: "success",
            title: "Hemos recibido tus datos.",
            text: "¡Pronto te contactará un agente!",
          }).then((result) => {
            if (result.value) {
              this.name = "";
              this.last_name = "";
              this.message = "";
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
              text: error.response.data.error,
              icon: "error",
            });
          }
          console.error(error);
        });
    },
  },
};
</script>
