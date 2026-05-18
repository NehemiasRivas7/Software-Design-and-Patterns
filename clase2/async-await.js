async function mostrarUsuario() {
    try {
        const usuario = await obtenerUsuario(1);
        console.log(usaurio);
    } catch (error) {
        console.log(error);
    }
}

mostrarUsuario();

// A better example 
function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function prepareCoffee() {
    console.log("1. Setting the water to boil");
    await esperar(1000)

    console.log("2. Adding some coffee");
    await esperar(1000)
    console.log("3. ¡Café listo! ☕");
    
}

prepareCoffee();

// Exercise
function verifyAge(age) {
    return new Promise( (resolve, reject) => {
        if (age >= 18) {
            resolve(
                {
                    message : "Allowd"
                }
            )
        } else {
            reject(
                "not allowed"
            )
        }
    })
}

async function enterSite(n) {
    try {
    const permiso = await verifyAge(n);
    console.log(permiso.message);
    } catch (error) {
        console.log(`${error}`);
    }
    
}

enterSite(9);

// Fetch
async function getData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await response.json();
    console.log(data);
}

getData();

// JSON.stringify
// Convierte un objeto JS a texto JSON. últil para enviar datos como en body de fetch

const usuario = {
    nombre: "Emanuel",
    edad: 12
}
const text = JSON.stringify(usuario);
console.log(text);
console.log(typeof(text));

// JSON.parse does exactly the opposite function, texto to JSON

const objectedText = JSON.parse(text);
console.log(objectedText);