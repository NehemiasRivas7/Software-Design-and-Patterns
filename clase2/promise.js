function obtenerUsuario(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id > 0 ) {
            resolve(
                {
                    id: id,
                    nombre: "Carlos"
                }
            );
        } else {
            reject("ID inválido");
        }
        }, 1000)
    })
}

obtenerUsuario(5).then((result) => console.log("Usuario: ", result.nombre) )
.catch((error) => console.log("Error", error));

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

verifyAge(15).then((msg) => console.log(msg.message)).catch((msg) => console.log(msg));