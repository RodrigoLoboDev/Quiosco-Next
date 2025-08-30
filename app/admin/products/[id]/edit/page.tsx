import EditProductForm from "@/components/product/EditProductForm"
import ProductForm from "@/components/product/ProductForm"
import GoBackButton from "@/components/ui/GoBackButton"
import { prisma } from "@/src/lib/prismaClient"
import { notFound } from "next/navigation"

// Buscamos un producto por su ID
async function getProductByID( id : number ) {
    const product = await prisma.product.findUnique({
        where: {
            id
        }
    })

    // Si cambian la URL redirija a la pagina 404
    if (!product) {
        notFound()
    }

    return product
}

const ProductEditPage = async ({params}: {params: Promise<{ id: string }>}) => {
    
    const { id } = await params
    const product = await getProductByID(+id)    
    
  return (
    <>
        <h1 className=" text-2xl my-10">Modificar Producto: {product.name}</h1>

        <GoBackButton />

        <EditProductForm>
            <ProductForm product={product} />
        </EditProductForm>
    </>
  )
}

export default ProductEditPage