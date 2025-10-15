// 2. Calcular precio de entradas al cine

/**
 * Pregunta de análisis: ¿Qué estructura condicional usarías para resolver este caso: if-
 * else if-else o switch? ¿Por qué?
 * * Respuesta de análisis: Usaría la estructura **if-else if-else**.
 * ¿Por qué? Porque las condiciones se basan en **rangos de valores** (menor de 12,
 * entre 12 y 18, mayor de 18) y en **comparaciones** (como '<' o '>='), no en valores fijos.
 * El 'switch' solo sirve para comparar contra valores exactos.
 */

let edadCliente = 16;
let esEstudiante = true;
let precioBase = 0;

if (edadCliente < 12) {
    precioBase = 5000; // Menos de 12 años
} else if (edadCliente <= 18) {
    precioBase = 8000; // Entre 12 y 18 años
} else {
    precioBase = 10000; // Mayor de 18 años
}

// Aplicamos el descuento si cumple la condición adicional
let precioFinal = precioBase;

if (esEstudiante) {
    // Descuento del 20% (multiplicamos por 0.80 para obtener el 80% del valor)
    precioFinal = precioBase * 0.80;
    console.log(`2. Calcular precio de entradas al cine: Precio base: ${precioBase}, ¡Descuento de estudiante aplicado! Precio final: ${precioFinal}`);
} else {
    console.log(`2. Calcular precio de entradas al cine: Precio final: ${precioFinal}`);
}