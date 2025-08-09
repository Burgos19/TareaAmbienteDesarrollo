// importamos la libreria 
const dayjs = require('dayjs');

// Parámetros del envío
const peso = 10; // en libras
const distancia = 150; // en km

// Costos fijos
const costoBase = 50.00;
let recargoPeso = 0;
let recargoDistancia = 0;

// Calcular recargo por peso
if (peso > 5) {
    recargoPeso = (peso - 5) * 20.00;
}

// Calcular recargo por distancia
if (distancia > 50) {
    recargoDistancia = (distancia - 50) * 10.00;
}

// Calcular costo total
const costoTotal = costoBase + recargoPeso + recargoDistancia;

// Calcular fecha estimada de entrega
const diasProcesamiento = 2;
const diasTransporte = Math.ceil(distancia / 100); // 1 día por cada 100 km
const fechaEntrega = dayjs().add(diasProcesamiento + diasTransporte, 'day').format('YYYY-MM-DD');

// Mostrar resultados
console.log(`Costo base: L${costoBase.toFixed(2)}`);
console.log(`Recargo por peso: L${recargoPeso.toFixed(2)}`);
console.log(`Recargo por distancia: L${recargoDistancia.toFixed(2)}`);
console.log(`Costo total: L${costoTotal.toFixed(2)}`);
console.log(`Fecha estimada de entrega: ${fechaEntrega}`);
