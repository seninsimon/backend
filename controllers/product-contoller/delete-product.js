const Product = require("../../models/product");

const deleteProduct = async (req, res) => {
	try {
		const { id } = req.params;
		if (!id) {
			return res.status(400).json({ message: "Product id is required" });
		}

		const deletedProduct = await Product.findByIdAndDelete(id);
		if (!deletedProduct) {
			return res.status(404).json({ message: "Product not found" });
		}

		return res.status(200).json({ message: "Product deleted successfully", product: deletedProduct });
	} catch (error) {
		return res.status(500).json({ message: "Failed to delete product", error: error.message });
	}
}

module.exports = { deleteProduct }