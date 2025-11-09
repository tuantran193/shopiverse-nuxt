import { PrismaClient } from "../../../../prisma/generated/client";

const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const { title, description, price, category, image } = query;

  let newProduct = null;
  try {
    newProduct = await prisma.products.create({
      data: {
        title,
        description,
        price: Number(price),
        category,
        image,
      },
    });
  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }

  return newProduct;
});
