console.log("===== Ejercicio 20 =====");

function password(texto) {
  return texto
    .toLowerCase()
    .replace(/ /g, "")
    .replace(/a/g, "4")
    .replace(/e/g, "3")
    .replace(/i/g, "1")
    .replace(/o/g, "0");
}

console.log(password("hola"));
console.log(password("esta es una prueba"));
console.log(password(""));
