<template>
  <div>
    <div id="App">
      <FilterProperty />
    </div>
  </div>
</template>

<script>
import FilterProperty from "./components/FilterProperty.vue";

export default {
  name: "App",
  components: {
    FilterProperty,
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
