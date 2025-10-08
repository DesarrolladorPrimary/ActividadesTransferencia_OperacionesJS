/*

Ejercicio 4: Estadísticas de calificaciones
Un aprendiz obtuvo las siguientes 4 notas: 4.5, 3.8, 2.9 y 4.0.
Se debe calcular:
• La suma de las 4 notas.
• El promedio.
• El resultado de la siguiente operación:
(nota1 + nota2) * (nota3 + nota4) / 2;
Requerimiento:
• Declara cada nota como constante.
• Usa variables para la suma, el promedio y el resultado de la expresión.

*/



// --- ENTRADA ---
// Declaramos cada nota como constante (no cambiarán durante la ejecución)
const nota1 = 4.5;  // Primera calificación del aprendiz
const nota2 = 3.8;  // Segunda calificación del aprendiz
const nota3 = 2.9;  // Tercera calificación del aprendiz
const nota4 = 4.0;  // Cuarta calificación del aprendiz

// --- PROCESO ---
// Calculamos la suma de las 4 notas
let sumaNotas = nota1 + nota2 + nota3 + nota4;

// Calculamos el promedio dividiendo la suma entre el número de notas (4)
let promedio = sumaNotas / 4;

// Calculamos el resultado de la expresión: (nota1 + nota2) * (nota3 + nota4) / 2
let resultadoExpresion = (nota1 + nota2) * (nota3 + nota4) / 2;

// --- SALIDA ---
// Mostramos los resultados en la consola
console.log(`Notas del aprendiz: ${nota1}, ${nota2}, ${nota3}, ${nota4}`);
console.log(`Suma de las notas: ${sumaNotas}`);
console.log(`Promedio de las notas: ${promedio}`);
console.log(`Resultado de la expresión: ${resultadoExpresion}`);