'use client'

import { SearchProductSchema } from "@/src/schemas"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

const ProductSearchForm = () => {

    const route = useRouter()

    const handleSearchProduct = (formData : FormData) => {
        const data = {
            search: formData.get('search')
        }
        const result = SearchProductSchema.safeParse(data)
        if (!result.success) {
            result.error?.issues.forEach(issue => {
                toast.error(issue.message)
            })
            return
        }
        route.push(`/admin/products/search?search=${result.data.search}`)
    }

  return (
    <form
        action={handleSearchProduct}
        className=" flex items-center bg-white"
    >
        <input 
            placeholder="Buscar Producto"
            type="text" 
            className=" p-2 placeholder-gray-400 w-full"
            name="search"
        />

        <input 
            type="submit" 
            className=" bg-indigo-600 p-2 uppercase text-white cursor-pointer"
            value={'Buscar'}
        />

    </form>
  )
}

export default ProductSearchForm