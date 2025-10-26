//Ejercicios individuales con ciclos
// 1. Promedio de calificaciones mayores o iguales a 70
let n = parseInt(prompt("Cantidad de calificaciones:"));
let suma = 0, cont = 0;
for (let i = 1; i <= n; i++) {
  let nota = parseFloat(prompt("Nota " + i + ":"));
  if (nota >= 70) {
    suma += nota;
    cont++;
  }
}
if (cont > 0) console.log("Promedio notas >= 70: " + (suma / cont).toFixed(2));
else console.log("No hay notas >= 70.");

// 2. Contar cuántos números negativos se ingresan
let n2 = parseInt(prompt("Ingrese cuántos números desea ingresar:"));
let contadorNegativos = 0;

for (let i = 1; i <= n2; i++) {
  let numero = parseFloat(prompt("Ingrese el número " + i + ":"));
  if (numero < 0) {
    contadorNegativos++;
  }
}

console.log("Cantidad de números negativos: " + contadorNegativos);

console.log(" ");

// 3. Promedio de edades: mayores vs menores de edad
let n3 = parseInt(prompt("Ingrese número de personas:"));
let sumaMayores = 0, sumaMenores = 0;
let contMayores = 0, contMenores = 0;

for (let i = 1; i <= n3; i++) {
  let edad = parseInt(prompt("Ingrese la edad de la persona " + i + ":"));
  if (edad >= 18) {
    sumaMayores += edad;
    contMayores++;
  } else {
    sumaMenores += edad;
    contMenores++;
  }
}

if (contMayores > 0) {
  console.log("Promedio de mayores de edad: " + (sumaMayores / contMayores).toFixed(2));
} else {
  console.log("No hay mayores de edad.");
}

if (contMenores > 0) {
  console.log("Promedio de menores de edad: " + (sumaMenores / contMenores).toFixed(2));
} else {
  console.log("No hay menores de edad.");
}

console.log(" ");

// 4. Mostrar la tabla de multiplicar de un número
let numeroTabla = parseInt(prompt("Ingrese un número para ver su tabla:"));

console.log("Tabla del " + numeroTabla + ":");
for (let i = 1; i <= 10; i++) {
  console.log(numeroTabla + " * " + i + " = " + (numeroTabla * i));
}

console.log(" ");

// 5. Promedio de números pares e impares
let n5 = parseInt(prompt("Ingrese cantidad de números:"));
let sumaPares = 0, sumaImpares = 0;
let contPares = 0, contImpares = 0;

for (let i = 1; i <= n5; i++) {
  let num = parseInt(prompt("Ingrese el número " + i + ":"));
  if (num % 2 === 0) {
    sumaPares += num;
    contPares++;
  } else {
    sumaImpares += num;
    contImpares++;
  }
}

if (contPares > 0) {
  console.log("Promedio de pares: " + (sumaPares / contPares).toFixed(2));
} else {
  console.log("No se ingresaron números pares.");
}

if (contImpares > 0) {
  console.log("Promedio de impares: " + (sumaImpares / contImpares).toFixed(2));
} else {
  console.log("No se ingresaron números impares.");
}