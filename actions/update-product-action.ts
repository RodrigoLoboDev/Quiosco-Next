"use server"

import { prisma } from "@/src/lib/prismaClient";
import { ProductFormSchema } from "@/src/schemas";
import { revalidatePath } from "next/cache";

export async function updateProduct(data: unknown, id: number) {        

    const result = ProductFormSchema.safeParse(data)

     if (!result.success) {
        return {
            errors: result.error.issues
        }
    }

    try {
        await prisma.product.update({
            where: {
                id
            },
            data: result.data
        })

        revalidatePath('/admin/products')
    } catch (error) {
        console.log(error);   
    }
}