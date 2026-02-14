console.log("===== Ejercicio 8 =====");

// Función que suma un rango de números
function sumarRango(inicio, fin) {

  let suma = 0;

  for (let i = inicio; i <= fin; i++) {
    suma += i;
  }

  return suma;
}

// Pruebas
console.log(sumarRango(0, 10)); // 55
console.log(sumarRango(12, 14)); // 39
console.log(sumarRango(5, 5)); // 5
