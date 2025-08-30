import { prisma } from "@/src/lib/prismaClient";


export async function GET() {
    const orders = await prisma.customerOrder.findMany({
        take: 5, // cantidad de registros similar a LIMIT en SQL
        where: {
            orderReadyAt: {
                not: null // las que no estan como null
            }
        },
        orderBy: {
            orderReadyAt: 'desc' // orden descendente asi las mas actuales se ponen al inicio
        },
        include: {
            orderProducts: {
                include: {
                    product: true // incluir los productos de las 
                }
            }
        }
    })
    return Response.json(orders)
}