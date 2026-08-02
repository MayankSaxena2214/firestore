const express = require("express");

const productRouter = express.Router();

const {
    createProduct,
    getProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/product.controller");

productRouter.post("/", createProduct);
productRouter.get("/:id", getProduct);
productRouter.patch("/:id", updateProduct);
productRouter.delete("/:id", deleteProduct);

module.exports = productRouter;