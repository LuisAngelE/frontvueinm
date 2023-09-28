<template>
  <div>
    <div class="constrain">
      <a href="https://mibien.mx/">
        <div class="mi-bien">MiBien</div>
      </a>
      <b-form-input
        type="text"
        id="place_input"
        aria-label="Large text input with switch"
        placeholder="Buscar Zona"
      ></b-form-input>

      <b-input-group-prepend is-text style="margin-left: 10px">
        <b-icon icon="search"></b-icon>
      </b-input-group-prepend>
    </div>
  </div>
</template>

<script>
/* eslint-disable no-undef */

export default {
  data() {
    return {
      map: null,
      marker: null,
      autocomplete: null,
      argCoords: { lat: 19.276073, lng: -99.660444 },
    };
  },
  created() {
    window.initMap = this.initMap.bind(this);
    const script = document.createElement("script");
    script.src =
      "https://maps.googleapis.com/maps/api/js?key=AIzaSyD7HfdUOFBcaGFd3hfS-MQr4X5Qi8hTGCo&libraries=places&callback=initMap";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  },
  methods: {
    initMap() {
      this.map = new google.maps.Map(document.getElementById("map"), {
        center: this.argCoords,
        zoom: 12,
      });
      this.marker = new google.maps.Marker({
        position: this.argCoords,
        map: this.map,
      });
      this.initAutocomplete();
    },
    initAutocomplete() {
      const input = document.getElementById("place_input");
      if (!(input instanceof HTMLInputElement)) {
        console.error(
          "Element with ID 'place_input' is not an HTMLInputElement"
        );
        return;
      }
      this.autocomplete = new google.maps.places.Autocomplete(input);
      this.autocomplete.addListener("place_changed", () => {
        const place = this.autocomplete.getPlace();
        this.map.setCenter(place.geometry.location);
        this.marker.setPosition(place.geometry.location);
      });
    },
  },
};
</script>

<style>
.mi-bien {
  font-size: 30px;
  color: rgb(255, 165, 0);
  margin-right: 1cm;
}

.constrain {
  max-width: 2000px;
  padding: 20px;
  display: flex;
  align-items: center;
}
</style>
