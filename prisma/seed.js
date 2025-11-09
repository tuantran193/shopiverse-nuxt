import { PrismaClient } from "./generated/client.js";
import { $fetch } from "ofetch";

const prisma = new PrismaClient();
const productsURL = "https://fakestoreapi.com/products";
const products = await $fetch(productsURL);

const seedProducts = async () => {
  try {
    for (const product of products) {
      await prisma.products.create({
        data: {
          title: product.title,
          description: product.description,
          image: product.image,
          category: product.category,
          price: product.price,
        },
      });
    }
    console.log(`✅ Seeded ${products.length} products successfully!`);
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

seedProducts();
