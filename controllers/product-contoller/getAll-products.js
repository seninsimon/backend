const Product = require('../models/Product');

const getProducts = async (req, res) => {
    try {
      const products = await Product.find(); // fetch all
      res.status(200).json({ products });
    } catch (err) {
      res.status(500).json({ message: "Error fetching products", error: err.message });
    }
  };


module.exports = {getProducts}