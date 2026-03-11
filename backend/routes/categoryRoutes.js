const express = require("express");
const router = express.Router();
const { createProduct } = require("../controllers/categoryController");

router.post("/product", createProduct);

module.exports = router;