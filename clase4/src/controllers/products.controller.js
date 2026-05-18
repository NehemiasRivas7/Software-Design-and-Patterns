// simple data 
export let products = [
    {
        id: 1,
        name: "Arroz blanco",
        category: "Granos básicos",
        price: 0.85,
        stock: 120,
        unit: "kg",
        expirationDate: "2026-12-15",
        supplier: "Distribuidora El Grano"
    },
    {
        id: 2,
        name: "Frijoles rojos",
        category: "Granos básicos",
        price: 1.10,
        stock: 1,
        unit: "kg",
        expirationDate: "2026-11-20",
        supplier: "Agroexport San Miguel"
    },
    {
        id: 3,
        name: "Aceite vegetal",
        category: "Aceites y grasas",
        price: 2.50,
        stock: 45,
        unit: "litro",
        expirationDate: "2027-03-01",
        supplier: "Industrias Alimenticias S.A."
    },
    {
        id: 4,
        name: "Azúcar morena",
        category: "Endulzantes",
        price: 0.95,
        stock: 5,
        unit: "kg",
        expirationDate: "2027-01-10",
        supplier: "Central Azucarera"
    },
    {
        id: 5,
        name: "Café molido",
        category: "Bebidas",
        price: 3.75,
        stock: 4,
        unit: "paquete 500g",
        expirationDate: "2026-09-30",
        supplier: "Cooperativa Cafetalera"
    }
]
// 1. CRUD. indication: "Crear, listar todos, obtener uno por id, actualizar y eliminar'
// getAll for getting all products
export const getAll = (req, res) => {

    // 2. Search products using query params
    const {name, category, low_stock} = req.query;

    // so the data keeps unmutable
    let result = products;

    if (name) result = result.filter(specificProduct => specificProduct.name === name);

    if (category) result = result.filter(specificProduct => specificProduct.category === category);

    // list products with stock below 5 
    if (low_stock==="true") result = result.filter(specificProduct => specificProduct.stock < 5);

    res.status(200).json(result);


}

// getById
export const getOne = (req, res) => {
    const product = products.find(specificProduct => specificProduct.id === parseInt(req.params.id));

    if (!product) return res.status(404).json({
        mensaje: "Product not found"
    })

    res.status(200).json(product)
}

// Add a new product
export const store = (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock,
        unit: req.body.unit,
        expirationDate: req.body.expirationDate,
        supplier: req.body.supplier
    }

    if (!req.body.name || !req.body.category || !req.body.price || !req.body.stock || !req.body.expirationDate) {
        return res.status(400).json({
            mensaje: "Some of the attributes are missing"
        })
    }

    products.push(newProduct);

    res.status(201).json(newProduct);
}

// Update a product
export const update = (req, res) => {

    const product = products.find(specificProduct => specificProduct.id === parseInt(req.params.id));

    if (!product) return res.status(404).json({
        mensaje: "Product not found"
    });

    const updatedProduct = {
        id: parseInt(req.params.id),
        ...req.body
    };

    Object.assign(product, updatedProduct);

    res.status(200).json(product);
}

// Delete a product
export const remove = (req, res) => {
    const product = products.find(specificProduct => specificProduct.id === parseInt(req.params.id));

    if (!product) return res.status(404).json({
        mensaje: "Product not found"
    });

    products = products.filter(specificProduct => specificProduct.id !== parseInt(req.params.id))

    res.status(200).json({
        mensaje: "Prducto eliminado correctamente",
        producto: product
    })
}