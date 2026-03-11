const calculateImpact = (product, quantity) => {

  const plasticPerUnit = 20; // grams
  const carbonPerUnit = 0.1; // kg

  const plastic_saved = plasticPerUnit * quantity;
  const carbon_avoided = carbonPerUnit * quantity;

  const statement =
    `This order prevented ${plastic_saved}g of plastic waste and avoided ${carbon_avoided}kg of CO2 emissions.`;

  return {
    plastic_saved,
    carbon_avoided,
    impact_statement: statement
  };
};

module.exports = calculateImpact;