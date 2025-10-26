// 1. Promedio de calificaciones mayores o iguales a 70
let calificaciones = [65, 80, 90, 50, 75];
let suma = 0, cont = 0;
for (let i = 0; i < calificaciones.length; i++) {
  if (calificaciones[i] >= 70) {
    suma += calificaciones[i];
    cont++;
  }
}
if (cont > 0) console.log("Promedio notas >= 70: " + (suma / cont).toFixed(2));
else console.log("No hay notas >= 70.");

// 2. Contar números negativos
let numeros = [3, -5, 0, 7, -1, -8];
let negativos = 0;
for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] < 0) negativos++;
}
console.log("Números negativos: " + negativos);

// 3. Promedio de edades (mayores y menores)
let edades = [17, 20, 35, 15, 18];
let sumaMay = 0, sumaMen = 0, contMay = 0, contMen = 0;
for (let i = 0; i < edades.length; i++) {
  if (edades[i] >= 18) {
    sumaMay += edades[i];
    contMay++;
  } else {
    sumaMen += edades[i];
    contMen++;
  }
}
if (contMay > 0) console.log("Promedio mayores: " + (sumaMay / contMay).toFixed(2));
if (contMen > 0) console.log("Promedio menores: " + (sumaMen / contMen).toFixed(2));


// 4. Tablas de multiplicar
let listaNumeros = [3, 5];
for (let i = 0; i < listaNumeros.length; i++) {
  console.log("Tabla del " + listaNumeros[i]);
  for (let j = 1; j <= 10; j++) {
    console.log(listaNumeros[i] + " x " + j + " = " + (listaNumeros[i] * j));
  }
}

// 5. Promedio de números pares e impares
let lista = [2, 5, 8, 9, 4, 7];
let sumaP = 0, sumaI = 0, contP = 0, contI = 0;
for (let i = 0; i < lista.length; i++) {
  if (lista[i] % 2 === 0) {
    sumaP += lista[i];
    contP++;
  } else {
    sumaI += lista[i];
    contI++;
  }
}
if (contP > 0) console.log("Promedio pares: " + (sumaP / contP).toFixed(2));
if (contI > 0) console.log("Promedio impares: " + (sumaI / contI).toFixed(2));
