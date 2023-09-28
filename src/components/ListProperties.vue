<template>
  <div>
    <link
      rel="stylesheet"
      href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css"
    />
    <div class="md-layout md-gutter md-content">
      <div v-for="prop in theprop" :key="prop.id">
        <md-card>
          <div
            v-bind:id="'c' + prop.id"
            data-bs-ride="carousel"
            style="margin: 5"
          >
            <b-carousel :id="'carousel-' + prop.id" :interval="3000">
              <b-carousel-slide
                v-for="(image, index) in prop.images"
                :key="index"
                :img-src="image.url"
                :caption="image.caption"
                style="width: 100%; height: 180px"
              ></b-carousel-slide>
            </b-carousel>
          </div>
          <div class="text-center">
            <span class="md-subheading">
              <b style="color: rgb(255, 165, 0)">
                {{ prop.name }}
              </b>
            </span>
          </div>

          <div style="margin-left: 20px">
            <span class="md-subheading">
              <i
                class="fa fa-map-marker"
                aria-hidden="true"
                style="color: rgb(255, 165, 0)"
              ></i>
              {{ prop.address.street_name }}
            </span>

            <div style="display: block; margin-bottom: 10px">
              <md-chip md-static>
                <i
                  class="fa fa-key"
                  aria-hidden="true"
                  style="color: rgb(255, 165, 0)"
                ></i>

                {{ prop.rules[0].name }}
              </md-chip>

              <md-chip md-static>
                <i
                  class="fa fa-money"
                  aria-hidden="true"
                  style="color: rgb(255, 165, 0)"
                ></i>
                {{ formatPrice(prop.rules[0].detail.final_price) }}MXN
              </md-chip>
            </div>

            <div>
              <md-chip md-static>
                <i
                  class="fa fa-home"
                  aria-hidden="true"
                  style="color: rgb(255, 165, 0)"
                ></i>

                {{ prop.category.name }}
              </md-chip>

              <md-chip md-static>
                <i
                  class="fa fa-square-o"
                  aria-hidden="true"
                  style="color: rgb(255, 165, 0)"
                >
                </i>
                {{ prop.details.size_total }}M²
              </md-chip>
            </div>
          </div>

          <md-card-expand>
            <md-card-actions md-alignment="space-between">
              <DetailsComponent :property="prop" />
              <VisitComponent :property="prop.id" />
            </md-card-actions>
          </md-card-expand>
        </md-card>
      </div>
    </div>
    <!-- <md-content class="">

    </md-content> -->
  </div>
</template>

<script>
import DetailsComponent from "../components/DetailsComponent.vue";
import VisitComponent from "../components/VisitComponent.vue";
import axios from "axios";

export default {
  name: "ListProperties",
  data() {
    return {
      properties: null,
    };
  },
  props: {
    theprop: null,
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
  components: {
    VisitComponent,
    DetailsComponent,
  },
  mounted() {
    axios
      .get("http://127.0.0.1:8000/api/properties")
      .then((response) => {
        this.properties = response.data.data;
      })
      .catch((error) => {
        console.log(error);
      });
  },
};
</script>

<style lang="scss" scoped>
.style {
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
}
.md-content {
  max-width: auto;
  max-height: 90vh;
  overflow: auto;
  display: flex;
  justify-content: center;
}
.md-card {
  width: 300px;
  height: 400px;
  margin: 4px;
  display: inline-block;
  vertical-align: top;
  border-radius: 5%;
}
</style>
