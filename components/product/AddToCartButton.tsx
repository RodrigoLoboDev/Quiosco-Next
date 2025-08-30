'use client'

import { useStore } from "@/src/store"
import { Product } from "@prisma/client"

export function AddToCartButton({ product }: { product: Product }) {
  const addToCart = useStore((state) => state.addToCart)

  return (
    <button
      onClick={() => addToCart(product)}
      className="bg-indigo-600 hover:bg-indigo-800 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer"
      type="button"
    >
      Agregar
    </button>
  )
}
