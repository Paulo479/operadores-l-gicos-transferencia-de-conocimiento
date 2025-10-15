console.log("----------------------------------------------------------");

// 3. Clasificación de números

let numClasificar = -7; // Pruebe con 5, -7 o 0

// Solución base (Positivo, Negativo, Cero)
console.log(`3. Clasificación de números - El número es: ${numClasificar}`);
if (numClasificar > 0) {
    console.log("Resultado base: Número positivo");
} else if (numClasificar < 0) {
    console.log("Resultado base: Número negativo");
} else {
    console.log("Resultado base: Cero");
}

/**
 * Extensión: ¿Cómo cambiaría la solución si quieres que, además, se verifique si el
 * número es par o impar?
 * * Respuesta a la Extensión: Cambiaría añadiendo un **if anidado** o una **condición AND**
 * dentro de cada bloque, usando el **operador módulo (%)**. Si el residuo de dividir
 * el número entre 2 es 0 (`numero % 2 === 0`), es par.
 */

// Solución con la extensión (Par/Impar)
if (numClasificar > 0) {
    console.log("Resultado Extendido: Número positivo");
    if (numClasificar % 2 === 0) {
        console.log("Y es par.");
    } else {
        console.log("Y es impar.");
    }
} else if (numClasificar < 0) {
    console.log("Resultado Extendido: Número negativo");
    // El módulo funciona igual para negativos, pero podemos añadir un check extra si queremos
    if (Math.abs(numClasificar) % 2 === 0) { // Usamos Math.abs() para asegurar que la paridad sea clara
        console.log("Y es par.");
    } else {
        console.log("Y es impar.");
    }
} else {
    console.log("Resultado Extendido: Cero (Es par).");
}