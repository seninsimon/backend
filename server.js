const express = require("express");
const app = express();
const dbConnection = require("./db/dbConnection");
const port = 3002;
const dotenv = require("dotenv");
dotenv.config();

dbConnection();
app.get("/", (req, res) => {
    res.send("Hello World");
})




app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})