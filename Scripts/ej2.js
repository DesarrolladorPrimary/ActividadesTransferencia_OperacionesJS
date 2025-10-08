/*

Ejercicio 2: Conversor de tiempo
Un aprendiz registró 7.200 segundos de actividad física. Necesita expresarlos en:
• Minutos.
• Horas.
• Días.
Requerimiento:
• Usa una constante para los segundos.
• Declara variables para almacenar las conversiones.

*/


// --- ENTRADA ---
// Definimos los segundos totales registrados como constante
const segundosTotales = 7200;  // Total de segundos registrados

// --- PROCESO ---
// Convertimos segundos a minutos (1 minuto = 60 segundos)
let minutos = segundosTotales / 60;

// Convertimos segundos a horas (1 hora = 3600 segundos)
let horas = segundosTotales / 3600;

// Convertimos segundos a días (1 día = 86400 segundos)
let dias = segundosTotales / 86400;

// --- SALIDA ---
// Mostramos los resultados de las conversiones
console.log(`${segundosTotales} segundos equivalen a:`);
console.log(`Minutos: ${minutos} min`);
console.log(`Horas: ${horas} hrs`);
console.log(`Días: ${dias} días`);