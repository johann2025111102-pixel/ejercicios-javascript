console.log("===== Ejercicio 11 =====");

// Función que suma todos los elementos de un arreglo
function sumarArreglo(arreglo) {

  let suma = 0;

  for (let i = 0; i < arreglo.length; i++) {
    suma += arreglo[i];
  }

  return suma;
}

// Pruebas
console.log(sumarArreglo([3, 1, 2])); // 6
console.log(sumarArreglo([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
console.log(sumarArreglo([])); // 0
