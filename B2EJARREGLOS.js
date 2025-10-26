//Ejercicios con arreglos
// 1. Contar caracteres de varias frases publicitarias
let frases = ["La tecnología avanza"];
for (let i = 0; i < frases.length; i++) {
  let texto = frases[i];
  console.log('"' + texto + '" → ' + texto.length + ' caracteres');
}
console.log("------------------------------------");

// 2. Contar apariciones de una vocal en cada título
let titulos = ["Programación avanzada"];
let vocal = prompt("Ingrese la vocal que desea contar:");
vocal = vocal.toLowerCase();

for (let i = 0; i < titulos.length; i++) {
  let texto = titulos[i].toLowerCase();
  let contador = 0;

  for (let j = 0; j < texto.length; j++) {
    if (texto[j] === vocal) {
      contador++;
    }
  }
  console.log('"' + titulos[i] + '" → ' + contador + " veces la '" + vocal + "'");
}

console.log("------------------------------------");

// 3. Invertir los nombres de varios productos
let productos = ["Laptop"];
for (let i = 0; i < productos.length; i++) {
  let original = productos[i];
  let invertido = "";

  for (let j = original.length - 1; j >= 0; j--) {
    invertido += original[j];
  }

  console.log('"' + original + '" → "' + invertido + '"');
}

console.log("----------");

// 4. Comparar longitudes de nombres de ciudades
let ciudades = ["Milagro", "Guayaquil"];
let ciudadMasLarga = ciudades[0];

for (let i = 1; i < ciudades.length; i++) {
  if (ciudades[i].length > ciudadMasLarga.length) {
    ciudadMasLarga = ciudades[i];
  }
}

console.log("La ciudad con más letras es '" + ciudadMasLarga + "' (" + ciudadMasLarga.length + " letras).");

console.log("----------");

// 5. Obtener iniciales de varios cargos profesionales
let cargos = ["Director General Académico"];

for (let i = 0; i < cargos.length; i++) {
  let palabras = cargos[i].split(" ");
  let iniciales = "";

  for (let j = 0; j < palabras.length; j++) {
    iniciales += palabras[j][0].toUpperCase() + ".";
  }

  console.log('"' + cargos[i] + '" → ' + iniciales);
}
