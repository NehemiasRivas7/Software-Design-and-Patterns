// Express es un framework de Node.js que facilita la creación de aplicaciones web y APIs. Proporciona una serie de características y herramientas que simplifican el manejo de rutas, solicitudes HTTP, middleware, y más. Con Express, los desarrolladores pueden construir aplicaciones web robustas y escalables de manera eficiente.
import express from "express";
// Para manejar solicitudes JSON, Express tiene un middleware incorporado llamado express.json(). Este middleware analiza el cuerpo de las solicitudes entrantes con formato JSON y lo convierte en un objeto JavaScript accesible a través de req.body. Esto es especialmente útil para manejar datos enviados desde el cliente, como formularios o solicitudes API que contienen información en formato JSON.
const app = express();
app.use(express.json());

// BD
// let because it might change
let users = [
    {
        id: "1",
        nombre: "Arnold",
        email: "arnold@example.com"
    },
    {
        id: "2",
        nombre: "Agatha",
        email: "agatha@example.com"
    }
];

// Get
app.get("/users", (req, res) => {
    res.json(users);
})


// GET BY ID
app.get("/users/:id", (req, res)=> {
    const user = users.find(u=> u.id === req.params.id);

    if (!user) return res.status(404).json(
        {
            Error: "No dncontrado"
        }
    )

    res.json(user);
} )


// POST /users ... create a new instance of an entity, its creating for example a new user like here..
app.post("/users", (req, res) => {

    const newUser = {
        id: new Date().toISOString(),
        name: req.body.name,
        email: req.body.email
    }

    if(!req.body.name || !req.body.email) return res.status(404).send("You must send a name and an email")

    users.push(newUser);

    res.status(201).json(newUser);
})


app.put("/users/:id", (req, res) => {

    const userIndex = users.findIndex(u => req.params.id === u.id);

    if (userIndex===-1) return res.status(404).json(
        {
            error: "User not found"
        }
    )

    users[userIndex] = {
        id: req.params.id,
        ...req.body
    }

    res.status(200).json(users[userIndex])
})

// PUT we must need an id and... this replaces some attributes
app.patch("/users/:id", (req, res) => {

    const user = users.find(u=> u.id === req.params.id);

    if(!user) return res.status(404).json(
        {
            mensje: "User not found"
        }
    )

    Object.assign(user, req.body); // matches with the existing attributes

    res.status(200).json(user)

})

// DELETE. removes a user
app.delete("/users/:id", (req, res) => {
    const user = users.find(u=> u.id === req.params.id);

    if(!user) return res.status(404).json(
        {
            mensaje: "User not found"
        }
    )
    users = users.filter(user => user.id !== req.params.id);

    res.status(200).json(
        {
            mensaje: "User deleted correctly"
        }
    )
})

app.listen(3000, () => console.log("Server on 3000 port"));

