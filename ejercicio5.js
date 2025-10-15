// 5. Sistema de calificaciones con condiciones lógicas

/**
 * Objetivo: Mostrar "Reprobado" si no cumple AMBAS condiciones:
 * 1. Nota final >= 60
 * 2. Asistencia >= 80%
 * * Usamos el operador lógico AND (&&) para verificar que las dos condiciones
 * se cumplan a la vez para aprobar. Si esta condición NO se cumple (el 'else'),
 * entonces se muestra "Reprobado".
 */

let notaFinal = 65; // Puedes cambiar la nota para probar (ej: 59 para reprobar)
let asistenciaPorcentaje = 75; // Puedes cambiar la asistencia (ej: 90 para aprobar o 75 para reprobar)

// La condición del 'if' evalúa el caso de "Aprobado"
if (notaFinal >= 60 && asistenciaPorcentaje >= 80) {
    // Si aprueba, no mostramos nada, ya que la solicitud es solo mostrar "Reprobado".
    // console.log("¡Aprobado!"); // Dejamos esto comentado para cumplir la solicitud.
} else {
    // Si la condición del 'if' no se cumple (no aprueba), mostramos "Reprobado".
    console.log("Reprobado");
}