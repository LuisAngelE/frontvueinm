import { onUnmounted } from "vue";

export default function (src) {
  // Retorna una promesa para cargar un script dinámicamente
  return new Promise((resolve, reject) => {
    // Intenta encontrar el script ya agregado al DOM
    let script = document.querySelector(`script[src="${src}"]`);

    // Si el script no existe, lo crea y lo agrega al head del documento
    if (!script) {
      script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.setAttribute("data-status", "loading"); 
      document.head.append(script); 
    }

    // Si el script ya está cargado, resuelve la promesa
    if (script.getAttribute("data-status") === "loaded") {
      resolve();
    }

    // Función que se llama cuando el script se carga correctamente
    function onScriptLoad() {
      resolve();
      script.setAttribute("data-status", "loaded"); 
    }

    // Función que se llama si ocurre un error al cargar el script
    function onScriptError() {
      reject();
      script.setAttribute("data-status", "error");
    }

    // Añade los manejadores de eventos para la carga y error del script
    script.addEventListener("load", onScriptLoad);
    script.addEventListener("error", onScriptError);

    // Limpia los eventos y elimina el script cuando el componente se desmonte
    onUnmounted(() => {
      if (document.head.contains(script)) {
        script.removeEventListener("load", onScriptLoad);
        script.removeEventListener("error", onScriptError);
        document.head.removeChild(script); 
      }
    });
  });
}