<!-- 
  Componente Vue.js llamado "MapComponent" que renderiza un mapa interactivo utilizando Google Maps. 
  - Solicita permiso para obtener la ubicación actual del usuario y centra el mapa en esa posición.
  - Muestra propiedades como marcadores en el mapa, con información detallada al hacer clic sobre ellos.
  - Implementa un campo de búsqueda con autocompletado de ubicaciones usando la API de Google Places.
  - El mapa tiene estilos personalizados para ajustar colores y visibilidad de elementos como carreteras y parques.
 -->
<template>
  <div>
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css" />
  </div>
</template>

<script>
/* eslint-disable no-undef */

export default {
  name: "MapComponent",
  data() {
    return {
      map: null,
      marker: null,
      markers: [],
      iframes: null,
      autocomplete: null,
      argCoords: { lat: 19.2877842, lng: -99.6627977 },
    };
  },
  props: {
    info: null,
  },
  created() {
    this.askForGeolocationPermission();
    const script = document.createElement("script");
    script.src =
      "https://maps.googleapis.com/maps/api/js?key=AIzaSyD7HfdUOFBcaGFd3hfS-MQr4X5Qi8hTGCo&libraries=places&callback=initMap";
    window.initMap = this.initMap.bind(this);
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (typeof google !== "undefined") {
        this.initMap();
      }
    };
    document.head.appendChild(script);
  },
  watch: {
    info() {
      this.datitos();
    },
  },
  methods: {
    askForGeolocationPermission() {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const userCoords = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            };
            this.initMap(userCoords);
          },
          (error) => {
            console.error("Error al obtener la ubicación:", error);
          }
        );
      } else {
        console.error("El navegador no admite la geolocalización.");
      }
    },
    initMap(argCoords) {
      let currentInfoWindow = null;
      if (typeof google === "undefined") {
        setTimeout(() => {
          this.initMap(argCoords);
        }, 100);
        return;
      }
      const mapStyles = [
        {
          featureType: "all",
          elementType: "geometry",
          stylers: [{ color: "#F4F4F4" }], // Fondo blanco suave
        },
        {
          featureType: "road.highway",
          elementType: "geometry",
          stylers: [{ color: "#B0B0B0" }], // Calles principales gris suave
        },
        {
          featureType: "road.arterial",
          elementType: "geometry",
          stylers: [{ color: "#D0D0D0" }], // Calles secundarias gris más claro
        },
        {
          featureType: "water",
          elementType: "geometry.fill",
          stylers: [{ color: "#B3E5FC" }], // Áreas de agua azul suave
        },
        {
          featureType: "landscape.natural",
          elementType: "geometry",
          stylers: [{ color: "#E0E0E0" }], // Áreas naturales gris claro
        },
        {
          featureType: "poi.park",
          elementType: "geometry.fill",
          stylers: [{ color: "#C5E1A5" }], // Parques verde claro
        },
        {
          featureType: "poi.business",
          elementType: "all",
          stylers: [{ visibility: "off" }], // Ocultar negocios
        },
        {
          featureType: "road",
          elementType: "labels.text.fill",
          stylers: [{ color: "#212121" }], // Textos gris oscuro
        },
        {
          featureType: "poi",
          elementType: "labels.text.fill",
          stylers: [{ color: "#E1A12E" }], // Puntos de interés en dorado
        },
      ];

      this.map = new google.maps.Map(document.getElementById("map"), {
        center: argCoords || this.argCoords,
        zoom: 14.8,
        styles: mapStyles,
      });
      const iconUser = "https://img.icons8.com/ios-filled/50/ffb300/marker.png";

      const marker = new google.maps.Marker({
        position: argCoords || this.argCoords,
        map: this.map,
        icon: {
          url: iconUser,
          scaledSize: new google.maps.Size(45, 45),
        },
        title: "Mi Ubicación Actual",
      });

      const infoWindow = new google.maps.InfoWindow({
        content: `<h6 style="color: black;">Mi Ubicación Actual</h6> <br>`,
      });

      marker.addListener("click", () => {
        if (currentInfoWindow) {
          currentInfoWindow.close();
        }
        infoWindow.open(this.map, marker);

        currentInfoWindow = infoWindow;
      });

      this.initAutocomplete();
      this.datitos();
    },
    datitos() {
      let currentInfoWindow = null;
      this.clearMarkers();
      this.info.forEach((item) => {
        const matches = item.address.iframe.match(/!2d([\d.-]+)!3d([\d.-]+)/);
        if (matches && matches.length === 3) {
          const lat = parseFloat(matches[2]);
          const lng = parseFloat(matches[1]);
          const iconURL =
            "https://img.icons8.com/ios-filled/50/ffb300/home.png";

          const marker = new google.maps.Marker({
            position: { lat, lng },
            map: this.map,
            icon: {
              url: iconURL,
              scaledSize: new google.maps.Size(40, 40),
            },
            title: item.name,
          });

          const infoWindow = new google.maps.InfoWindow({
            content: `
              <div>
                <img src="${item.images[0].url}" style="height: 150px; width: 150px; margin: 0 auto; display: block;">
              </div>
          
              <div style="color: rgb(255, 165, 0); text-align: center;">
                <h5>${item.name}</h5> 
              </div>
              <div style="color: black;">
                <h6>
                  <i
                    class="fa fa-map-marker"
                    aria-hidden="true"
                    style="color: rgb(255, 165, 0)"
                  ></i>
                  ${item.address.street_name}
                </h6>
              </div>
              <div style="color: black;">
                <h6>
                  <i
                    class="fa fa-key"
                    aria-hidden="true"
                    style="color: rgb(255, 165, 0)"
                  ></i>
                  ${item.rules[0].name} 
                  <i
                    class="fa fa-money"
                    aria-hidden="true"
                    style="color: rgb(255, 165, 0)"
                  ></i>
                  ${item.rules[0].detail.final_price}MXN
                </h6>
              </div>
              <div style="color: black;">
                <h6>
                  <i
                    class="fa fa-home"
                    aria-hidden="true"
                    style="color: rgb(255, 165, 0)"
                  ></i>
                  ${item.category.name} 
                  <i
                    class="fa fa-square-o"
                    aria-hidden="true"
                    style="color: rgb(255, 165, 0)"
                  ></i>
                  ${item.details.size_total}M²
                </h6>
              </div>
              <div style="color: black;">
                <h6>
                  <i
                    class="fa fa-user"
                    aria-hidden="true"
                    style="color: rgb(255, 165, 0)"
                  ></i>
                  Propietario:
                  ${item.owner.name}
                </h6>
                <br>
              </div>
            `,
          });

          marker.addListener("click", () => {
            if (currentInfoWindow) {
              currentInfoWindow.close();
            }
            infoWindow.open(this.map, marker);

            currentInfoWindow = infoWindow;
          });
          this.markers.push(marker);
        }
      });
    },
    clearMarkers() {
      this.markers.forEach((marker) => marker.setMap(null));
      this.markers = [];
    },
    initAutocomplete() {
      const input = document.getElementById("place_input");
      if (!(input instanceof HTMLInputElement)) {
        console.error(
          "Element with ID 'place_input' is not an HTMLInputElement"
        );
        return;
      }
      const options = {
        componentRestrictions: { country: "MX" },
      };
      this.autocomplete = new google.maps.places.Autocomplete(input, options);
      this.autocomplete.addListener("place_changed", () => {
        const place = this.autocomplete.getPlace();
        this.map.setCenter(place.geometry.location);
        this.marker.setPosition(place.geometry.location);
      });
    },
  },
  formatPrice(value) {
    var formatter = new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      minimumFractionDigits: 2,
    });
    return formatter.format(value);
  },
};
</script>
