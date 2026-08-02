const express = require("express");
const dotenv = require("dotenv");
const userRouter = require("./routes/user.routes");
const productRouter = require("./routes/product.routes");

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/users",userRouter);
app.use("/products",productRouter);

module.exports = app;