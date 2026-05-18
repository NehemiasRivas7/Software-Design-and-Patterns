//  traditional way
function saludar1(nombre) {
    return `Hola, ${nombre}`
}

// Arrow function
const saludar2 = (nombre) => `Hola, ${nombre}`;
// When having just one parameter, omiting parenthesis it's ok
const saludar = nombre => "hola, " + nombre;
console.log(saludar("Emanuel"));

// when there is more logic: it does need keys and a return
const amplioSaludar = nombre => {
    const mensaje = "Hola " + nombre + " Espero estés bien";
    return mensaje;
}

console.log(amplioSaludar("Karl"));

// Conviértelas tú:
function sumar1(a, b) {
  return a + b;
}

// Arrow version

const sumar = (a, b) => a + b;
console.log(sumar(1,2));

function esMayorDeEdad1(edad) {
  return edad >= 18;
}

const esMayorDeEdad = edad => edad>=18;
console.log(esMayorDeEdad(8));

function saludarDosVeces1(nombre) {
  const saludo = "Hola " + nombre;
  return saludo + " | " + saludo;
}

const saludarDosVeces = nombre => {
    const saludo = "Hola " + nombre;
    return saludo + " | " + saludo;
}
console.log(saludarDosVeces("Ema"));