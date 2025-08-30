"use server"

import { prisma } from "@/src/lib/prismaClient"
import { OrderSchema } from "@/src/schemas"

export async function createOrder(data : unknown) {
    const result = OrderSchema.safeParse(data)
    if (!result.success) {
        return {
            status: false,
            errors: result.error.issues
        }
    }

    try {
        await prisma.customerOrder.create({
            data: {
                name: result.data.name,
                total: result.data.total,
                orderProducts: {
                    create: result.data.orderProducts.map(product => ({
                        productId: product.id,
                        quantity: product.quantity
                    }))
                }
            }
        })

        return {
            status: true,
            message: "Order Creada Correctamente"
        }
        
    } catch (error) {
        console.log(error);   
    }
}