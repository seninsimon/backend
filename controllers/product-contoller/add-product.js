const Product = require("../../models/product");

const addProduct = async (req, res) => {
    const { productName, productDescription, productPrice } = req.body;
    const product = await Product.create({ productName, productDescription, productPrice });
    res.status(201).json({ message: "Product created successfully", product });
}

module.exports = { addProduct }