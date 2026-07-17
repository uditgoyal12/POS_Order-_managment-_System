require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const PRODUCTS = [
  {
    name: "Classic Gulab Jamun",
    price: 120,
    category: "Desserts",
    description: "Soft milk dumplings soaked in sweet rose syrup.",
    image: "",
    sortOrder: 10,
    unit: "piece",
  },
  {
    name: "Kesar Rasmalai",
    price: 180,
    category: "Desserts",
    description: "Paneer discs in saffron-infused creamy milk.",
    image: "",
    sortOrder: 20,
    unit: "piece",
  },
  {
    name: "Paneer Tikka",
    price: 250,
    category: "Starters",
    description: "Grilled cottage cheese cubes marinated in spices.",
    image: "",
    sortOrder: 10,
    unit: "kg",
  },
  {
    name: "Hara Bhara Kabab",
    price: 140,
    category: "Starters",
    description: "Spinach and peas kabab with a crispy golden crust.",
    image: "",
    sortOrder: 20,
    unit: "piece",
  },
  {
    name: "Vegetable Biryani",
    price: 280,
    category: "Main Course",
    description: "Aromatic basmati rice cooked with vegetables and spices.",
    image: "",
    sortOrder: 10,
    unit: "kg",
  },
  {
    name: "Malai Kofta",
    price: 260,
    category: "Main Course",
    description: "Paneer and vegetable dumplings in creamy gravy.",
    image: "",
    sortOrder: 20,
    unit: "kg",
  },
];

async function seedProducts() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB for product seeding");

  for (const item of PRODUCTS) {
    const existing = await Product.findOne({
      name: item.name,
      category: item.category,
    });
    if (existing) {
      Object.assign(existing, item);
      await existing.save();
      console.log(`Updated product: ${item.name}`);
    } else {
      await Product.create(item);
      console.log(`Created product: ${item.name}`);
    }
  }

  console.log("\nProduct seeding complete.");
  await mongoose.disconnect();
}

seedProducts().catch((err) => {
  console.error(err);
  process.exit(1);
});
