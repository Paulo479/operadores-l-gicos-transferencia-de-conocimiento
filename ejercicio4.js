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
