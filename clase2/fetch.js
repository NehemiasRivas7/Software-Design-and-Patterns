// FETCH IS A PROMISE, then it can be resolved or rejected
// fetch rarely ever fails, just for conection loss or maybe the url does not exist. However, if the servers responds with a 404, 500, fetch considers it as resolved too

async function example() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        console.log(response);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log("Error de red", error);
    }
}

example();

// So if you want to know like the status, you can use response.status. 
// response.ok is true if the status is 200-299, false if not
// EXAMPLE OF GET MANY AND THE OK
async function ejemplo2() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!respuesta.ok) {
      throw new Error("Error del servidor: " + respuesta.status);
    }

    const datos = await respuesta.json();
    console.log(datos);

  } catch (error) {
    console.log("Algo falló:", error.message);
  }
}
console.log(ejemplo2());

// GET
async function getById(id) {

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

        const data = await response.json();
        console.log(data);

    } catch {
        console.log("Error de red o URL inexistente");
    }

}

getById(1);

// POST
// CREATING SOMETHING NEW


async function createNewPost() {
    const newPost = {
        title: "Living",
        body: "Content for new users in this subject",
        uderId: 1
    };

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify(newPost)
    });

    if (!response.ok) throw new Error("No se pudo crear");

    const datos = await response.json();
    console.log(datos);
}

createNewPost();