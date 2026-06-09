
//inventory management system
import express from "express";

const app = express();
app.use(express.json());

const products = [];


app.get("/", (req, res) => {
    res.send({ message: "Inventory Management System Running" });
});

// GET 
app.get("/api/products", (req, res) => {
    res.send(products);
});

// POST Product
app.post("/api/products", (req, res) => {
    const data = req.body;

    const newProduct = {
        ...data,
        id: products.length + 1
    };

    products.push(newProduct);

    res.send({
        message: "Product added successfully",
        product: newProduct
    });
});

// PUT 
app.put("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const data = req.body;

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.send({
            message: "Product not found"
        });
    }

    product.name = data.name;
    product.quantity = data.quantity;
    product.price = data.price;

    res.send({
        message: "Product updated successfully",
        product
    });
});

// DELETE Product
app.delete("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const productIndex = products.findIndex(
        p => p.id === id
    );

    if (productIndex === -1) {
        return res.send({
            message: "Product not found"
        });
    }

    products.splice(productIndex, 1);

    res.send({
        message: "Product deleted successfully",
        products
    });
});

app.listen(3000, () => {
    console.log("Server is up and running");
});