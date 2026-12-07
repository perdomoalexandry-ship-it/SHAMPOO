// ======================================
// INVESTIGACIÓN DE MERCADO
// ALEXANDRY SHAMPOO
// ======================================


// EDITA ESTOS DATOS CUANDO TENGAS
// LOS RESULTADOS REALES DE TU ENCUESTA.

const encuesta = {
  pregunta: "¿Cuál es tu principal necesidad capilar?",
  participantes: 32,

  resultados: [
    { opcion: "Hidratación del cabello", porcentaje: 65.6 },
    { opcion: "Limpieza", porcentaje: 45.6 },
    { opcion: "Control de frizz", porcentaje: 12.5 },
    { opcion: "Facilidad para peinar", porcentaje: 6.3 }
  ],

  decision: "El 65.6 % de los encuestados señaló la hidratación como su principal necesidad capilar. Por ello, Alexandry Shampoo destaca la hidratación como uno de los beneficios principales de su propuesta."
};



// ======================================
// MOSTRAR PREGUNTA
// ======================================

document.getElementById("survey-question").textContent =
    encuesta.pregunta;



// ======================================
// MOSTRAR PARTICIPANTES
// ======================================

document.getElementById("survey-total").textContent =
    "Total de personas encuestadas: " + encuesta.participantes;



// ======================================
// MOSTRAR DECISIÓN
// ======================================

document.getElementById("market-decision").textContent =
    encuesta.decision;



// ======================================
// CREAR GRÁFICA DE RESULTADOS
// ======================================

const chart = document.getElementById("chart");


// Limpiar contenido anterior

chart.innerHTML = "";


// Crear cada barra

encuesta.resultados.forEach(function(resultado) {

    // Contenedor de la barra

    const item = document.createElement("div");

    item.classList.add("bar-item");


    // Nombre y porcentaje

    const label = document.createElement("div");

    label.classList.add("bar-label");


    label.innerHTML = `
        <span>${resultado.opcion}</span>
        <strong>${resultado.porcentaje}%</strong>
    `;


    // Fondo de la barra

    const background = document.createElement("div");

    background.classList.add("bar-background");


    // Barra de porcentaje

    const fill = document.createElement("div");

    fill.classList.add("bar-fill");


    // Evitar porcentajes fuera del rango permitido

    const porcentaje = Math.max(
        0,
        Math.min(100, Number(resultado.porcentaje) || 0)
    );


    fill.style.width = porcentaje + "%";


    // Unir los elementos

    background.appendChild(fill);

    item.appendChild(label);

    item.appendChild(background);

    chart.appendChild(item);

});