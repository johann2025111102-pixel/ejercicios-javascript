console.log("===== Ejercicio 17 =====");

function capitalizar(texto) {
  let palabras = texto.split(" ");
  for (let i = 0; i < palabras.length; i++) {
    if (palabras[i].length > 0) {
      palabras[i] = palabras[i][0].toUpperCase() + palabras[i].slice(1);
    }
  }
  return palabras.join(" ");
}

console.log(capitalizar("hola mundo"));
console.log(capitalizar("make it real"));
console.log(capitalizar(""));
