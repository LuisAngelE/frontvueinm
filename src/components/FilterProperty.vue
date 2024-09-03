<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <div class="md-layout md-gutter">
      <div class="col-md-6" style="padding-left: 1.1%">
        <div
          class="md-layout-item lg-layout-item"
          v-if="vistaActual === 'vista1'"
        >
          <div id="search">
            <input
              type="search"
              id="place_input"
              placeholder="Buscar por Dirección"
              action="search?q="
            />
          </div>
          <MapComponent :info="infoprops" />

          <div class="md-layout md-gutter">
            <div
              class="md-layout-item md-medium-size-33 md-small-size-50 md-xsmall-size-100"
            >
              <md-field>
                <label>Tipo de operación:</label>
                <md-select v-model="selected_service" multiple>
                  <b style="margin-left: 30px">Tipo de operación:</b>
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
            <div
              class="md-layout-item md-medium-size-33 md-small-size-50 md-xsmall-size-100"
            >
              <md-field>
                <label>Categorias:</label>
                <md-select v-model="selected_category" multiple>
                  <b style="margin-left: 30px">Categorias:</b>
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
            <div
              class="md-layout-item md-medium-size-33 md-small-size-50 md-xsmall-size-100"
            >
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
            <div
              class="md-layout-item md-medium-size-33 md-small-size-50 md-xsmall-size-100"
            >
              <md-field>
                <label>Estado:</label>
                <md-select v-model="selected_state">
                  <b style="margin-left: 30px">Estado:</b>
                  <hr />
                  <md-option
                    v-for="state in states"
                    :value="state.id"
                    :key="state.id"
                  >
                    <span>
                      {{ state.name }}
                    </span>
                  </md-option>
                </md-select>
              </md-field>
            </div>
            <div
              class="md-layout-item md-medium-size-33 md-small-size-50 md-xsmall-size-100"
              v-if="selected_state"
            >
              <md-field>
                <label>Municipio:</label>
                <md-select v-model="selected_municipality">
                  <b style="margin-left: 30px">Municipio:</b>
                  <hr />
                  <md-option
                    v-for="municipality in municipalities"
                    :value="municipality.id"
                    :key="municipality.id"
                  >
                    <span>
                      {{ municipality.name }}
                    </span>
                  </md-option>
                </md-select>
              </md-field>
            </div>
          </div>
          <div id="map" style="height: 90vh"></div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="md-layout-item lg-layout-item">
          <div
            v-if="!errored && loading"
            class="alert alert-warning align-text-center container text-center"
          >
            <strong>Cargando Información...</strong>
          </div>
          <div
            v-if="errored"
            class="alert alert-danger align-items-center container text-center"
          >
            <strong
              >No es posible obtener la información en este momento, por favor
              recargue nuevamente o intente más tarde.</strong
            >
          </div>
          <div
            v-if="!loading && !errored && !success"
            class="alert alert-info align-text-center container text-center"
          >
            <strong>No hay resultados para la búsqueda actual.</strong>
          </div>

          <ListProperties
            :theprop="searchResults"
            @openNewView="abrirNuevaVista"
            v-if="vistaActual === 'vista1'"
          />
        </div>
      </div>
    </div>
    <ViewComponent
      :property="prop"
      @regresarVista1="regresarVista1"
      v-if="vistaActual === 'vista2'"
    />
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
      success: false,
      services: null,
      categories: null,
      errored: false,
      country: null,
      selected_state: "",
      selected_municipality: "",
      states: null,
      municipalities: null,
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
      });

    this.$http
      .get("/services")
      .then((response) => {
        this.services = response.data.data;
      })
      .catch((error) => {
        console.error("Error al obtener datos:", error);
        this.errored = true;
      });

    this.$http
      .get("/properties")
      .then((response) => {
        this.infoprops = response.data.data;
        this.searchResults = response.data.data;
        this.prop = response.data.data;
        this.success = response.data.data.length > 0 ? true : false;
        this.loading = false;
      })
      .catch((error) => {
        console.error("Error al obtener datos:", error);
        this.errored = true;
        this.success = false;
      });

    this.fetchStates();
  },
  methods: {
    regresarVista1() {
      this.vistaActual = "vista1";
    },
    abrirNuevaVista(property) {
      this.vistaActual = "vista2";
      this.prop = property;
    },
    search() {
      this.success = false;
      this.loading = true;
      if (
        this.selected_category.length > 0 ||
        this.selected_service.length > 0 ||
        this.selected_state.length > 0 ||
        this.selected_municipality.length > 0 ||
        this.searchTerm.length > 0
      ) {
        this.$http
          .get("/properties", {
            params: {
              categorias: this.selected_category ?? undefined,
              tipos: this.selected_service ?? undefined,
              name: this.searchTerm ?? undefined,
              state: this.selected_state ?? undefined,
              municipality: this.selected_municipality ?? undefined,
            },
          })
          .then((response) => {
            this.infoprops = response.data.data;
            this.searchResults = response.data.data;
            this.success = response.data.data.length > 0 ? true : false;
            this.loading = false;
          })
          .catch((error) => {
            console.error("Error al obtener datos:", error);
            this.errored = true;
            this.success = false;
          });
      }
    },
    fetchStates() {
      this.$http
        .get("/states")
        .then((response) => {
          this.states = response.data.data;
        })
        .catch((error) => {
          console.error("Error al obtener estados:", error);
        });
    },
    fetchMunicipalities(state_id) {
      this.$http
        .get(`/states/municipalities/${state_id}`)
        .then((response) => {
          this.municipalities = response.data.data;
        })
        .catch((error) => {
          console.error("Error al obtener municipios:", error);
        });
    },
  },
  watch: {
    selected_category() {
      this.search();
    },
    selected_service() {
      this.search();
    },
    selected_state(newStateId) {
      this.fetchMunicipalities(newStateId);
      this.search();
    },
    selected_municipality() {
      this.search();
    },
    searchResults(newResults) {
      this.infoprops = newResults;
    },
  },
};
</script>

<style>
#place_input {
  border-radius: 40px;
  border: 2px solid black;
  width: 100%;
  height: 40px;
  padding: 22px;
}
</style>
