const express = require("express");
const { addProduct } = require("../../controllers/product-contoller/add-product");
const { updateProduct } = require("../../controllers/product-contoller/update-product");
const { deleteProduct } = require("../../controllers/product-contoller/delete-product");
const { getProducts } = require("../../controllers/product-contoller/getAll-products");

const router = express.Router();

router.post("add/", addProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);
router.get("get/",getProducts)

module.exports = router;


