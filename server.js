const express = require("express");
const app = express();
const dbConnection = require("./db/dbConnection");
const dotenv = require("dotenv");
const authRoutes = require("./routes/auth/auth.route");
const productRoutes = require("./routes/product/product.route");
dotenv.config();

dbConnection();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);



const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})