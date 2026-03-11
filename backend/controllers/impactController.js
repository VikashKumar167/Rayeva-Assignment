const Order = require("../models/Order");
const AILog = require("../models/AILog");
const calculateImpact = require("../services/impactService");

exports.createOrder = async (req, res) => {

  try {

    const { product, quantity } = req.body;

    const impact = calculateImpact(product, quantity);

    const order = await Order.create({
      product,
      quantity,
      ...impact
    });

    await AILog.create({
      module: "impact_generator",
      prompt: `product:${product}, qty:${quantity}`,
      response: impact
    });

    res.json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};