/*

Ejercicio 3: Producción de una fábrica
Una máquina produce 250 piezas por hora.
En 8 horas de trabajo se necesita calcular:
• El total de piezas fabricadas.
• Cuántas cajas de 12 piezas se llenan.


• Cuántas piezas quedan sueltas.
Requerimiento:
• Usa constantes para la producción por hora, las horas trabajadas y la capacidad
de las cajas.
• Usa variables para el total de piezas, cajas llenas y piezas sobrantes.

*/

// --- ENTRADA ---
// Definimos las constantes del problema
const piezasPorHora = 250;     // Número de piezas que produce la máquina por hora
const horasTrabajadas = 8;     // Número de horas que trabaja la máquina
const capacidadCaja = 12;      // Número de piezas que caben en cada caja

// --- PROCESO ---
// Calculamos el total de piezas fabricadas en 8 horas
let totalPiezas = piezasPorHora * horasTrabajadas;

// Calculamos cuántas cajas se pueden llenar completamente (usamos Math.floor para redondear hacia abajo)
let cajasLlenas = Math.floor(totalPiezas / capacidadCaja);

// Calculamos cuántas piezas quedan sueltas (resto de la división)
let piezasSueltas = totalPiezas % capacidadCaja;

// --- SALIDA ---
// Mostramos los resultados
console.log(`Total de piezas fabricadas: ${totalPiezas} piezas`);
console.log(`Cajas llenas: ${cajasLlenas} cajas`);
console.log(`Piezas sueltas: ${piezasSueltas} piezas`);

