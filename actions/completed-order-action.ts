"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/src/lib/prismaClient"
import { OrderIdSchema } from "@/src/schemas"

export async function completedOrder(formData: FormData) {
    //const orderId = formData.get('orderId')!
    const data = {
        orderId: formData.get('orderId')
    }

    const result = OrderIdSchema.safeParse(data)
    if (result.success) {
        try {
            await prisma.customerOrder.update({
                where: {
                    id: result.data.orderId
                },
                data: {
                    status: true,
                    orderReadyAt: new Date(Date.now())
                }
            })
            revalidatePath('/admin/orders')
        } catch (error) {
            console.log(error);
        }
    }
}