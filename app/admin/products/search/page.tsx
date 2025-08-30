import ProductSearchForm from "@/components/product/ProductSearchForm";
import ProductTable from "@/components/product/ProductTable";
import { prisma } from "@/src/lib/prismaClient";


async function getSearchProducts(search : string) {
    return await prisma.product.findMany({
        where: {
            name: {
                contains: search,
                mode: 'insensitive' // habilitamos este modo para que no se tenga en cuenta mayusculas y minusculas en la busqueda
            }
        },
        include: {
            category: true
        }
    })
}


const SearchProducts = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { search } = await searchParams;
  const products = await getSearchProducts(search as string);

  return (
    <>
      <h1 className=" text-2xl my-10">
        Resultado de Busqueda: <span className=" font-bold">{search}</span>
      </h1>

      <div className="flex flex-col lg:flex-row lg:justify-end gap-5">
        <ProductSearchForm />
      </div>

      {products.length ? (
        <ProductTable products={products} />
      ) : (
        <p className=" mt-5 text-center">No hay resultados en la busqueda</p>
      )}
    </>
  );
}

export default SearchProducts