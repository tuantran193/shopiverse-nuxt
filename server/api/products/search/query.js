import { PrismaClient } from "../../../../prisma/generated/client";

const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const queryItem = query.input;
  const products = await prisma.products.findMany({
    where: {
      OR: [
        { title: { contains: queryItem, mode: "insensitive" } },
        { description: { contains: queryItem, mode: "insensitive" } },
      ],
    },
  });

  return products;
});
