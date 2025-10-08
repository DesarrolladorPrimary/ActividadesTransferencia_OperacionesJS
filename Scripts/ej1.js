/*

Ejercico 1: Calculadora de gastos de viaje
Un grupo de amigos realiza un viaje con los siguientes costos fijos:
• Transporte: $120.000
• Alojamiento: $200.000
• Alimentación: $150.000
El total debe dividirse en partes iguales entre 4 personas. Además, cada persona
entregará $130.000 y se debe calcular el sobrante.
Requerimiento:
• Usa constantes para los costos y la cantidad de personas.
• Usa variables para el total, el aporte individual y el sobrante.

*/



// --- ENTRADA ---
// Definimos los costos fijos del viaje como constantes (no cambiarán durante la ejecución)
const transporte = 120000;     // Costo del transporte en pesos
const alojamiento = 200000;    // Costo del alojamiento en pesos
const alimentacion = 150000;   // Costo de la alimentación en pesos

// Definimos la cantidad de personas como constante
const personas = 4;            // Número de personas que compartirán los gastos

// --- PROCESO ---
// Calculamos el total de gastos sumando todos los costos
let totalGastos = transporte + alojamiento + alimentacion;

// Definimos cuánto aporta cada persona
let aportePorPersona = 130000; // Aporte de cada persona en pesos

// Calculamos cuánto debe pagar cada persona dividiendo el total entre el número de personas
let costoPorPersona = totalGastos / personas;

// Calculamos el sobrante restando los gastos totales del total aportado por todas las personas
let sobrante = (aportePorPersona * personas) - totalGastos;

// --- SALIDA ---
// Mostramos en consola el costo por persona y el sobrante total
console.log(`El costo por persona es: $${costoPorPersona}`);
console.log(`El sobrante total es: $${sobrante}`);
alert(`El costo por persona es: $${costoPorPersona}`);
alert(`El sobrante total es: $${sobrante}`);
