const Product = require("../models/Product");
const AILog = require("../models/AILog");
const generateCategory = require("../services/aiCategoryService");

exports.createProduct = async (req, res) => {
  try {

    const { name, description } = req.body;

    const aiResult = generateCategory(name, description);

    const product = await Product.create({
      name,
      description,
      ...aiResult
    });

    await AILog.create({
      module: "category_generator",
      prompt: description,
      response: aiResult
    });

    res.json(product);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};