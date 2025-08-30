import { CustomerOrder, OrderProduct, Product } from "@prisma/client";

export type OrderItem = Pick<Product, 'id' | 'name' | 'price'> & {
    quantity: number
    subtotal: number
}

export type OrderWithProducts = CustomerOrder & {
    orderProducts: (OrderProduct & {
        product: Product
    })[]
}