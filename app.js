// 1. Acceso a un sistema

/**
 * Pregunta de análisis: ¿Qué operador lógico usarías para verificar que se cumplan
 * ambas condiciones?
 * * Respuesta de análisis: Usaría el operador lógico **AND** (Y), representado como **&&**
 * en JavaScript. Este operador es el único que obliga a que tanto el nombre de usuario
 * como la contraseña sean correctos al mismo tiempo para dar acceso.
 */

// Ejemplo de la lógica en JavaScript
let usuario = "admin";
let clave = "1234";

if (usuario === "admin" && clave === "1234") {
    console.log("1. Acceso a un sistema: Acceso concedido");
} else {
    console.log("1. Acceso a un sistema: Acceso denegado");
}

console.log("----------------------------------------------------------");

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

console.log("----------------------------------------------------------");

// 4. Menú de opciones (Cajero automático)

let opcionMenu = 5; // Pruebe con 1, 2, 3, 4 o 5

/**
 * Pregunta de análisis: ¿Qué pasaría si el usuario ingresa un número que no está entre 1
 * y 4?
 * * Respuesta de análisis: Si ingresa un número fuera de 1 y 4 (como 5, 0 o 99), el
 * programa ejecutaría el bloque **default** del `switch`. Este bloque está hecho
 * precisamente para manejar entradas que no coinciden con ninguno de los **case**
 * definidos, mostrando usualmente un error o un mensaje de "Opción no válida".
 */

console.log(`4. Menú de opciones - Opción ingresada: ${opcionMenu}`);
switch (opcionMenu) {
    case 1:
        console.log("Acción: Consultar saldo.");
        break; // Importante para que no siga evaluando los otros casos
    case 2:
        console.log("Acción: Retirar dinero.");
        break;
    case 3:
        console.log("Acción: Depositar dinero.");
        break;
    case 4:
        console.log("Acción: Salir.");
        break;
    default: // Este es el caso que se ejecuta si no coincide con 1, 2, 3 o 4
        console.log("Acción: ¡ERROR! Opción no válida. Por favor, ingrese un número entre 1 y 4.");
        break;
}

console.log("----------------------------------------------------------");

// 5. Sistema de calificaciones con condiciones lógicas

/**
 * Pregunta de análisis: ¿Qué operador lógico garantiza que ambas condiciones se
 * evalúen al mismo tiempo?
 * * Respuesta de análisis: El operador lógico **AND** (Y), representado como **&&**.
 * Es el único que exige que la Nota (>= 60) Y la Asistencia (>= 80%) sean **VERDADERAS**
 * simultáneamente para dar el resultado de "Aprobado".
 */

let notaFinal = 65;
let asistenciaPorcentaje = 75; // Prueba con 90 para aprobar o 75 para reprobar

if (notaFinal >= 60 && asistenciaPorcentaje >= 80) {
    console.log("5. Sistema de calificaciones: ¡Aprobado!");
} else {
    console.log("5. Sistema de calificaciones: Reprobado.");
}