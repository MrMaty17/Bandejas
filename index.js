// Valores originales
const preciosOriginales = {
  "70x90": { arenado: 5812.48, reparadas: 6974.97 },
  "60x80": { arenado: 5324.00, reparadas: 6388.80 },
  "60x40": { arenado: 4848.83, reparadas: 5818.60 },
  "45x70": { arenado: 5089.74, reparadas: 6107.70 }
};

// Copia que se modifica
let precios = JSON.parse(JSON.stringify(preciosOriginales));

// Renderizar tabla con inputs
function renderTabla() {
  const filas = document.querySelectorAll("tbody tr");
  const filaArenado = filas[0].querySelectorAll("input");
  const filaReparadas = filas[1].querySelectorAll("input");

  Object.keys(precios).forEach((medida, i) => {
    filaArenado[i].value = precios[medida].arenado.toFixed(2);
    filaReparadas[i].value = precios[medida].reparadas.toFixed(2);
  });
}

// Guardar en localStorage
function guardarPrecios() {
  localStorage.setItem("precios", JSON.stringify(precios));
}

// Cargar de localStorage
function cargarPrecios() {
  const datos = localStorage.getItem("precios");
  if (datos) {
    precios = JSON.parse(datos);
  }
}

// Modificar precios con factor
function modificarPrecios(factor) {
  Object.keys(precios).forEach(medida => {
    precios[medida].arenado *= factor;
    precios[medida].reparadas *= factor;
  });
  guardarPrecios();
  renderTabla();
}

// Restaurar originales
function restaurarPrecios() {
  precios = JSON.parse(JSON.stringify(preciosOriginales));
  guardarPrecios();
  renderTabla();
}

// Detectar cambios manuales en inputs
function activarEdicion() {
  const filas = document.querySelectorAll("tbody tr");
  const filaArenado = filas[0].querySelectorAll("input");
  const filaReparadas = filas[1].querySelectorAll("input");

  Object.keys(precios).forEach((medida, i) => {
    filaArenado[i].addEventListener("change", e => {
      precios[medida].arenado = parseFloat(e.target.value) || 0;
      guardarPrecios();
    });
    filaReparadas[i].addEventListener("change", e => {
      precios[medida].reparadas = parseFloat(e.target.value) || 0;
      guardarPrecios();
    });
  });
}

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  cargarPrecios();
  renderTabla();
  activarEdicion();

  document.getElementById("btnSumar").addEventListener("click", () => {
    modificarPrecios(1.10);
  });

  document.getElementById("btnRestar").addEventListener("click", () => {
    modificarPrecios(0.90);
  });

  document.getElementById("btnRestaurar").addEventListener("click", () => {
    restaurarPrecios();
  });
});