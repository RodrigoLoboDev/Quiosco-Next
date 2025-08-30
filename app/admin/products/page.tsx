import ProductSearchForm from "@/components/product/ProductSearchForm";
import ProductsPagination from "@/components/product/ProductsPagination";
import ProductTable from "@/components/product/ProductTable";
import { prisma } from "@/src/lib/prismaClient"
import Link from "next/link";

async function getTotalProducts() {
  return await prisma.product.count()
}

async function getProducts(currentPage : number, pageSize : number) {

  const skip = (currentPage - 1) * pageSize

  return await prisma.product.findMany({
    take: pageSize, // es como un LIMIT en SQL
    skip, // es de que registro comienza la consulta
    include: {
      category: true
    }
  })
}

export type ProductsWithCategory = Awaited<ReturnType<typeof getProducts>>

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {    
  // searchParams -> es para leer los datos de url lo que pasamos despues de un ? por ejemplo ?page=2
  const { page } = await searchParams
  
  const currentPage = parseInt(page as string, 10) || 1; // como page es un string lo vamos a convertir a numero entero si no tenemos nada sera 1 osea la pagina 1
  // console.log(currentPage);
  
  const pageSize = 10;
  
  const productsData = getProducts(currentPage, pageSize)  
  const totalProductsData = getTotalProducts()
  const [products, totalProducts] = await Promise.all([productsData, totalProductsData])

  const totalPages = Math.ceil(totalProducts / pageSize)
  
  
  return (
    <>
      <h1 className=" text-2xl my-10">Administrar Productos</h1>

      <div className="flex flex-col lg:flex-row lg:justify-between gap-5">
        <Link
          className=" bg-amber-400 w-full lg:w-auto text-xl px-6 py-1 text-center font-bold cursor-pointer rounded-lg"
          href={'/admin/products/new'}
        >Crear Producto</Link>
        <ProductSearchForm />
      </div>

      <ProductTable
        products={products}
      />

      <ProductsPagination 
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </>
  )
}