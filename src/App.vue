<template>
  <!-- Contenedor principal de la aplicación que renderiza el componente FilterProperty -->
  <div id="app">
    <FilterProperty /> <!-- Componente para filtrar propiedades -->
  </div>
</template>

<script>
// Importación del componente FilterProperty
import FilterProperty from "./components/FilterProperty.vue";

export default {
  name: "App", // Nombre del componente principal
  components: {
    FilterProperty, // Se incluye el componente FilterProperty
  },
};
</script>
