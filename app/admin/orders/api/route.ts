import { prisma } from "@/src/lib/prismaClient";

export async function GET() {
  const orders = await prisma.customerOrder.findMany({
    where: {
      status: false,
    },
    include: {
      orderProducts: {
        include: {
          product: true,
        },
      },
    },
  });
  return Response.json(orders);
}