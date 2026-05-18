import {products} from "./products.controller.js";

const paymentMethods = ["efectivo", "tarjeta", "transferencia"];

let sales = [
    {
        id: 1,
        datetime: "2026-01-01T23:54:00",
        products: [
            {
                productId: 1,
                quantity: 2,
                price: 0.85
            }
        ],
        total: 1.70 ,
        method: paymentMethods[0]
    },

    {
        id: 2,
        datetime: "2026-05-18T12:00:00",
        products: [
            {
                productId: 2,
                quantity: 1,
                price: 1.1
            },
            {
                productId: 3,
                quantity: 3,
                price: 1.5
            }
        ],
        total: 5.6,
        method: paymentMethods[1]
    }

]


// Listing today's sales
export const getAllToday = (req, res) => {

    const currentDay = new Date();
    console.log(currentDay);

    const result = sales.filter(sale => {

        const dateSale = new Date(sale.datetime);

        return (currentDay.getDay() === dateSale.getDay() 
        && currentDay.getMonth() === dateSale.getMonth() 
        && currentDay.getFullYear() === dateSale.getFullYear())

    }
    );

    res.status(200).json(result)
}

// Detalle completo de una venta Obtener toda la información de una venta específica por id
export const getOne = (req, res) => {

    const sale = sales.find(sale => sale.id === parseInt(req.params.id));

    if(!sale) return res.status(400).json({
        mensaje: "Sale not found"
    })

    res.status(200).json(sale)
}

//  Registering a sale must reduce the products stock

export const store = (req, res) => {

    let productsArray = req.body.products;

    if(!Array.isArray(products) || products.length===0) return res.status(400).json({
        mensaje: "Para los productos, debes subir un Array"
    }) 

    let total = 0;

    // now, its time to verify that each product actually exists. If one of them does not, then the sale wont be done
    productsArray.map(
        productRequest => {
            const specificProduct = products.find(prod => prod.id === productRequest.productId);

            if(!specificProduct) return res.json({
                mensaje: `Id: ${productRequest.productId} de producto no encontrado`
            });

            // now, it validates that the stock is enough, if so then it reduces it
            if (productRequest.quantity > specificProduct.stock) return res.status(400).json({
                mensaje: "Stock insuficiente para uno de los productos"
            })
            specificProduct.stock = specificProduct.stock - productRequest.quantity;

            productRequest.price = specificProduct.price;
            total += productRequest.quantity * productRequest.price;

        }
    )

    // Verifies that the payment method is one of the options
    if (!paymentMethods.includes(req.body.method)) return res.status(400).json({
        mensaje: "El método de pago no es correcto"
    })


    const newSale = {
            id: sales.length + 1,
            datetime: new Date(),
            products: productsArray,
            total: total,
            method: req.body.method 
    }

    res.status(201).json(newSale)


}
