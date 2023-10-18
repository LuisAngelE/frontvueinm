<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <div style="text-align: center">
      <button
        @click="showDialog = true"
        type="button"
        class="btn"
        style="background-color: #ffb020; color: white"
      >
        Contactar
      </button>
    </div>
    <md-dialog :md-active.sync="showDialog">
      <md-dialog-title class="text-center" style="color: #ffb020"
        >Datos de contacto<br />En breve nos pondremos en contacto
        contigo</md-dialog-title
      >
      <form @submit="validateForm">
        <md-tab>
          <md-field>
            <label>Nombre Completo:</label>
            <md-textarea v-model="name" type="text" md-autogrow></md-textarea>
          </md-field>

          <md-field>
            <label>Telefono:</label>
            <md-input v-model="phone" type="number" md-autogrow></md-input>
          </md-field>

          <md-field>
            <label>Correo Electronico:</label>
            <md-textarea v-model="email" type="email" md-autogrow></md-textarea>
          </md-field>

          <md-field>
            <label>Mensaje:</label>
            <md-textarea
              v-model="message"
              type="text"
              md-autogrow
            ></md-textarea>
          </md-field>

          <div class="d-flex justify-content-center">
            <div>
              <button
                type="submit"
                class="btn"
                style="background-color: #ffb020; color: white"
              >
                <i class="fa fa-phone" aria-hidden="true"> Contactar</i>
              </button>
            </div>

            <div>
              <button
                type="button"
                class="btn"
                @click="clickBtn()"
                style="background-color: #06cf9c; color: white"
              >
                <i class="fa fa-whatsapp" aria-hidden="true"> Whatsapp</i>
              </button>
            </div>

            <div>
              <button
                type="button"
                class="btn"
                style="background-color: #ff0000; color: white"
                @click="showDialog = false"
              >
                <i class="fa fa-times" aria-hidden="true"> Cancelar</i>
              </button>
            </div>
          </div>
        </md-tab>
      </form>
    </md-dialog>
  </div>
</template>

<script>
import axios from "axios";
import Swal from "sweetalert2";

export default {
  props: {
    property: null,
  },
  data() {
    return {
      showDialog: false,
      name: null,
      message: null,
      phone: null,
      email: null,
      property_id: this.property,
    };
  },
  methods: {
    clickBtn() {
      window.location.href = "https://wa.me/7223682545";
    },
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
      if (!this.message) {
        return Swal.fire({
          showConfirmButton: false,
          timer: 3000,
          title: "Oops..",
          text: "Debes agregar tu asunto ha atender",
          icon: "error",
        });
      }
      axios
        .post("https://api.mibien.mx/api/property/book", {
          name: this.name,
          message: this.message,
          phone: this.phone,
          email: this.email,
          property_id: this.property_id,
        })
        .then(() => {
          Swal.fire({
            icon: "success",
            title: "Bien hecho",
            text: "Cita registrada con exito!",
            timer: 4000,
          }).then((result) => {
            if (result.value) {
              this.name = "";
              this.message = "";
              this.phone = "";
              this.email = "";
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