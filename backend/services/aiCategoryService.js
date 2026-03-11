const generateCategory = (name, description) => {

  const text = (name + " " + description).toLowerCase();

  let category = "General";
  let subcategory = "Misc";

  if (text.includes("bamboo") || text.includes("toothbrush")) {
    category = "Personal Care";
    subcategory = "Oral Care";
  }

  if (text.includes("bag")) {
    category = "Accessories";
    subcategory = "Reusable Bags";
  }

  const tags = [
    "eco-friendly",
    "sustainable",
    "plastic-free",
    "green product",
    "environment friendly"
  ];

  const filters = [];

  if (text.includes("bamboo")) filters.push("biodegradable");
  if (text.includes("vegan")) filters.push("vegan");
  if (text.includes("recycled")) filters.push("recycled");

  return {
    category,
    subcategory,
    tags,
    sustainability_filters: filters
  };
};

module.exports = generateCategory;