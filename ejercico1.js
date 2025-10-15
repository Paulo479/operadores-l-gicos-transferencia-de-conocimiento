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