const Product = require("../../models/product");

const updateProduct = async (req, res) => {
    const { productName, productDescription, productPrice } = req.body;
    const product = await Product.findByIdAndUpdate(req.params.id, { productName, productDescription, productPrice });
    res.status(200).json({ message: "Product updated successfully", product });
}

module.exports = { updateProduct }