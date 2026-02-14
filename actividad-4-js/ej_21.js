console.log("===== Ejercicio 21 =====");

function pares(arreglo) {
  let resultado = [];
  for (let i = 0; i < arreglo.length; i++) {
    if (arreglo[i] % 2 === 0) {
      resultado.push(arreglo[i]);
    }
  }
  return resultado;
}

console.log(pares([1, 2, 3, 4, 5, 6]));
console.log(pares([]));
