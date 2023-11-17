<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <div class="md-layout md-gutter">
      <div
        class="md-layout-item lg-layout-item"
        v-if="vistaActual === 'vista1'"
      >
        <div id="search">
          <input
            type="search"
            id="place_input"
            placeholder="Buscar Zona"
            action="search?q="
          />
        </div>
        <MapComponent :info="infoprops" />
        <div class="md-layout md-gutter">
          <div class="md-layout-item">
            <md-field>
              <label>Tipo de operación:</label>
              <md-select v-model="selected_service" multiple>
                <b style="margin-left: 30px">Tipo:</b>
                <hr />
                <md-option
                  v-for="service in services"
                  :value="service.name"
                  :key="service.name"
                >
                  <span>
                    {{ service.name }}
                  </span>
                </md-option>
              </md-select>
            </md-field>
          </div>

          <div class="md-layout-item">
            <md-field>
              <label>Categorias:</label>
              <md-select v-model="selected_category" multiple>
                <b style="margin-left: 30px">Tipo:</b>
                <hr />
                <md-option
                  v-for="category in categories"
                  :value="category.name"
                  :key="category.name"
                >
                  <span>
                    {{ category.name }}
                  </span>
                </md-option>
              </md-select>
            </md-field>
          </div>

          <div class="md-layout-item">
            <md-field>
              <label>Nombre o Dirección.</label>
              <md-textarea
                type="text"
                v-model="searchTerm"
                md-autogrow
                @input="search"
              ></md-textarea>
            </md-field>
          </div>
        </div>

        <div id="map" style="height: 70vh"></div>
      </div>
      <div class="md-layout-item lg-layout-item">
        <br />
        <h2 class="results" v-if="searchResults.length === 0">
          ¡ No se Encontraron Resultados !
        </h2>
        <div class="spinner">
          <md-progress-spinner
            class="md-accent"
            :md-stroke="5"
            md-mode="indeterminate"
            v-if="loading"
          ></md-progress-spinner>
        </div>

        <ListProperties
          :theprop="searchResults"
          @openNewView="abrirNuevaVista"
          v-if="vistaActual === 'vista1'"
        />
        <ViewComponent
          :property="prop"
          @regresarVista1="regresarVista1"
          v-if="vistaActual === 'vista2'"
        />
      </div>
    </div>
  </div>
</template>

<script>
import MapComponent from "../components/MapComponent.vue";
import ListProperties from "../components/ListProperties.vue";
import ViewComponent from "../components/ViewComponent.vue";

export default {
  name: "FilterProperty",
  data() {
    return {
      vistaActual: "vista1",
      selected_category: "",
      selected_service: "",
      searchTerm: "",
      infoprops: [],
      searchResults: [],
      loading: true,
      services: null,
      categories: null,
      errored: false,
      country: null,
    };
  },
  components: {
    MapComponent,
    ListProperties,
    ViewComponent,
  },
  mounted() {
    this.$http
      .get("/categories")
      .then((response) => {
        this.categories = response.data.data;
      })
      .catch((error) => {
        console.error("Error al obtener datos:", error);
        this.errored = true;
      })
      .finally(() => (this.loading = false));

    this.$http
      .get("/services")
      .then((response) => {
        this.services = response.data.data;
      })
      .catch((error) => {
        console.error("Error al obtener datos:", error);
        this.errored = true;
      })
      .finally(() => (this.loading = false));

    this.$http
      .get("/properties")
      .then((response) => {
        this.infoprops = response.data.data;
        this.searchResults = response.data.data;
        this.prop = response.data.data;
      })
      .catch((error) => {
        console.error("Error al obtener datos:", error);
        this.errored = true;
      })
      .finally(() => (this.loading = false));
  },
  methods: {
    regresarVista1() {
      this.vistaActual = "vista1"; // Cambiar a la vista 1
    },
    abrirNuevaVista(property) {
      this.vistaActual = "vista2";
      this.prop = property;
    },
    search() {
      if (
        this.selected_category.length > 0 ||
        this.selected_service.length > 0 ||
        this.searchTerm.length > 0
      ) {
        this.loading = true;

        this.$http
          .get("/properties", {
            params: {
              categorias: this.selected_category ?? undefined,
              tipos: this.selected_service ?? undefined,
              name: this.searchTerm ?? undefined,
            },
          })
          .then((response) => {
            this.infoprops = response.data.data;
            this.searchResults = response.data.data;
          })
          .catch((error) => {
            console.error("Error al obtener datos:", error);
            this.errored = true;
          })
          .finally(() => (this.loading = false));
      }
    },
  },
  watch: {
    selected_category() {
      this.search();
    },
    selected_service() {
      this.search();
    },
  },
};
</script>

<!-- Estilos del Componente -->
<style>
.results {
  font-size: 30px;
  color: #ffb020;
  margin-right: 1cm;
  text-align: center;
}

.spinner {
  display: flex;
  justify-content: center;
}

#place_input {
  border-radius: 30px;
  border: 1px solid black;
  width: 100%;
  height: 40px;
  padding: 15px;
}

#search {
  display: flex;
}
</style>
