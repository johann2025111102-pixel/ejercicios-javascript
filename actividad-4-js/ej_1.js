console.log("===== Ejercicio 1 =====");

// Función que valida la contraseña
function contrasenaValida(password) {
  return password === "2Fj(jjbFsuj" || password === "eoZiugBf&g9";
}

// Pruebas
console.log(contrasenaValida("2Fj(jjbFsuj")); // true
console.log(contrasenaValida("eoZiugBf&g9")); // true
console.log(contrasenaValida("hola")); // false
console.log(contrasenaValida("")); // false
