import { create } from "zustand";
import { OrderItem } from "./types";
import { Product } from "@prisma/client";

interface store {
    order: OrderItem[]
    addToCart: (product: Product) => void
    increaseQuantity: (id: Product['id']) => void
    decreaseQuantity: (id: Product['id']) => void
    removeToCart: (id: Product['id']) => void
    resetCart: () => void
}

export const useStore = create<store>((set, get) => ({
    order: [],
    addToCart: (product) => {

        const existProduct = get().order.find(stateProduct => stateProduct.id === product.id)

        if (!existProduct) {
            const { id, name, price } = product
            const newItem = {
                id,
                name,
                price,
                quantity: 1,
                subtotal: product.price
            }
            set((state) => ({
                order: [...state.order, newItem]
            }))
        } else {
            set((state) => ({
                order: state.order.map(item => {
                    if (item.id === product.id) {
                        return {
                            ...item,
                            quantity: item.quantity + 1,
                            subtotal: item.price * (item.quantity + 1)
                        }
                    }
                    return item
                })
            }))
        }
    },
    increaseQuantity: (id) => {
        set((state) => ({
            order: state.order.map(item => {
                if (item.id === id) {
                    return {
                        ...item,
                        quantity: item.quantity + 1,
                        subtotal: item.price * (item.quantity + 1)
                    }
                }
                return item
            })
        }))
    },
    decreaseQuantity: (id) => {

        const product = get().order.find(stateProduct => stateProduct.id === id)

        if (product && product.quantity !== 1) {
            set((state) => ({
                order: state.order.map(item => {
                    if (item.id === id) {
                        return {
                            ...item,
                            quantity: item.quantity - 1,
                            subtotal: item.price * (item.quantity - 1)
                        }
                    }
                    return item
                })
            }))
        }
    },
    removeToCart: (id) => {
        set(() => ({
            order: get().order.filter(item => item.id !== id)
        }))
    },
    resetCart: () => {
        set(() => ({
            order: []
        }))
    }
}))