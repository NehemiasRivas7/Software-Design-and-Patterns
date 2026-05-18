// Exercise 1 class 4. "Tienda de Abarrotes 'Don Chico'"
// In the index, normally goes the server
import express from "express";

import productRoutes from "./src/routes/products.routes.js"
import saleRoutes from "./src/routes/sales.routes.js"

const app = express();

// I guess, this should go in the middleware carpet
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/sales", saleRoutes);


app.listen(3000, () => {
    console.log("Servidor corriendo en el puerto 3000");
})