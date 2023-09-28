<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />

    <div class="md-layout md-gutter" style="background-color: #f6f6f6">
      <div class="md-layout-item lg-layout-item">
        <MapComponent />
        <div class="md-layout md-gutter">
          <div
            class="md-layout-item"
            style="margin-left: 20px; max-width: auto"
          >
            <md-field>
              <label>Categorias:</label>
              <md-select v-model="selected_category" multiple>
                <b style="margin-left: 40px">Tipo:</b>
                <hr />
                <md-option
                  v-for="category in categories"
                  :value="category.name"
                  :key="category.name"
                >
                  <span>
                    <i class="fa fa-home" aria-hidden="true">
                      {{ category.name }}
                    </i>
                  </span>
                </md-option>
              </md-select>
            </md-field>
          </div>
          <div
            class="md-layout-item"
            style="margin-left: 20px; max-width: auto"
          >
            <md-field>
              <label>Servicios:</label>
              <md-select v-model="selected_service" multiple>
                <b style="margin-left: 40px">Tipo:</b>
                <hr />
                <md-option
                  v-for="service in services"
                  :value="service.name"
                  :key="service.name"
                >
                  <span>
                    <i class="fa fa-key" aria-hidden="true">
                      {{ service.name }}
                    </i>
                  </span>
                </md-option>
              </md-select>
            </md-field>
          </div>

          <div
            class="md-layout-item"
            style="margin-left: 20px; max-width: auto"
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
        </div>
        <div id="map" style="height: 80vh; width: 80vh: "></div>
      </div>
      <div class="md-layout-item lg-layout-item">
        <div style="flex: 1; padding: 10px"></div>

        <div style="flex: 1; margin-top: 10px">
          <h2 class="results" v-if="searchResults.length === 0">
            ¡ No se Encontraron Resultados !
          </h2>
          <h2 class="results" v-if="searchResults.length > 0">
            Agregados Recientemente
          </h2>
          <md-progress-spinner
            class="md-accent"
            :md-stroke="5"
            md-mode="indeterminate"
            v-if="loading"
          ></md-progress-spinner>
          <ListProperties :theprop="searchResults" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MapComponent from "../components/MapComponent.vue";
import ListProperties from "../components/ListProperties.vue";

import axios from "axios";

export default {
  name: "FilterProperty",
  data() {
    return {
      selected_category: "",
      selected_service: "",
      searchTerm: "",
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
  },
  mounted() {
    axios
      .get("http://127.0.0.1:8000/api/categories")
      .then((response) => {
        this.categories = response.data.data;
      })
      .catch((error) => {
        console.log(error);
        this.errored = true;
      })
      .finally(() => (this.loading = false));
    axios
      .get("http://127.0.0.1:8000/api/services")
      .then((response) => {
        this.services = response.data.data;
      })
      .catch((error) => {
        console.log(error);
        this.errored = true;
      });
    axios
      .get("http://127.0.0.1:8000/api/properties")
      .then((response) => {
        this.searchResults = response.data.data;
      })
      .catch((error) => {
        console.log(error);
        this.errored = true;
      })
      .finally(() => (this.loading = false));
  },
  methods: {
    search() {
      if (
        this.selected_category.length > 0 ||
        this.selected_service.length > 0 ||
        this.searchTerm.length > 0
      ) {
        this.loading = true;
        axios
          .get("http://127.0.0.1:8000/api/properties", {
            params: {
              categorias: this.selected_category ?? undefined,
              tipos: this.selected_service ?? undefined,
              name: this.searchTerm ?? undefined,
            },
          })
          .then((response) => {
            this.searchResults = response.data.data;
            console.log(this.searchResults, "api");
            console.log(this.selected_category, "category");
            console.log(this.selected_service, "service");
          })
          .catch((error) => {
            console.error(error);
          })
          .finally(() => {
            this.loading = false;
          });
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
<style lang="scss" scoped>
.md-content {
  max-width: 650px;
  max-height: 400px;
  overflow: auto;
}

.card-expansion {
  height: 480px;
}
.md-card {
  width: 320px;
  margin: 4px;
  display: inline-block;
  vertical-align: top;
}

.results {
  font-size: 30px;
  color: rgb(255, 165, 0);
  margin-right: 1cm;
  text-align: center;
}

.md-progress-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
