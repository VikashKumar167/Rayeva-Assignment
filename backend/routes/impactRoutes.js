const express = require("express");
const router = express.Router();
const { createOrder } = require("../controllers/impactController");

router.post("/order", createOrder);

module.exports = router;