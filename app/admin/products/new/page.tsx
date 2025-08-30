import AddProductForm from "@/components/product/AddProductForm"
import ProductForm from "@/components/product/ProductForm"

const NewProduct = () => {
  return (
    <>
      <h1 className=" text-2xl my-10">Crear Producto</h1>

      <AddProductForm>
        <ProductForm />
      </AddProductForm>
    </>
  )
}

export default NewProduct