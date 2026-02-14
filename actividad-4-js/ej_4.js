console.log("===== Ejercicio 4 =====");

// Función que imprime cada elemento en una línea
function imprimirArreglo(...elementos) {
  for (let i = 0; i < elementos.length; i++) {
    console.log(elementos[i]);
  }
}

// Prueba
imprimirArreglo(1, "Hola", 2, "Mundo");
