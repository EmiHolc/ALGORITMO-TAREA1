
// 1. Contar caracteres de una frase publicitaria
let frase = prompt("Ingrese una frase publicitaria:");
console.log("La frase tiene " + frase.length + " caracteres.");

// 2. Contar apariciones de una vocal en un título
let titulo = prompt("Ingrese un título:");
let vocal = prompt("Ingrese la vocal que desea contar:");
let contadorVocal = 0;
titulo = titulo.toLowerCase();
vocal = vocal.toLowerCase();

for (let i = 0; i < titulo.length; i++) {
  if (titulo[i] === vocal) {
    contadorVocal++;
  }
}

console.log("La vocal '" + vocal + "' aparece " + contadorVocal + " veces.");
// 3. Invertir un nombre de producto
let producto = prompt("Ingrese el nombre de un producto:");
let invertido = "";
for (let i = producto.length - 1; i >= 0; i--) {
  invertido += producto[i];
}
console.log("El nombre invertido es: " + invertido);

// 4. Comparar nombres de ciudades por longitud
let ciudad1 = prompt("Ingrese el nombre de la primera ciudad:");
let ciudad2 = prompt("Ingrese el nombre de la segunda ciudad:");
if (ciudad1.length > ciudad2.length) {
  console.log("La palabra '" + ciudad1 + "' tiene más letras");
} else if (ciudad2.length > ciudad1.length) {
  console.log("La palabra '" + ciudad2 + "' tiene más letras");
} else {
  console.log("Ambas palabras tienen la misma cantidad de letras");
}

// 5. Obtener iniciales de un cargo profesional
let cargo = prompt("Ingrese un cargo profesional:");
let palabras = cargo.split(" ");
let iniciales = "";
for (let i = 0; i < palabras.length; i++) {
  iniciales += palabras[i][0].toUpperCase() + ".";
}
console.log("Las iniciales son: " + iniciales);