"use client";
import Link from "next/link";

type ProductsPaginationProps = {
  currentPage: number;
  totalPages: number;
  perPage?: number; // por si quieres parametrizar
};

const ProductsPagination = ({ currentPage, totalPages }: ProductsPaginationProps) => {

  const pages = Array.from({length: totalPages}, (_, i) => i + 1)

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  if (totalPages <= 1) return null; // si solo hay 1 página, no mostramos la paginación

  return (
    <nav className="flex justify-center py-10 gap-1 items-center">
      {hasPrev && (
        <Link 
            href={`/admin/products?page=${currentPage - 1}`} 
            aria-label="Anterior" 
            className=" bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0">
          &laquo;
        </Link>
      )}

      {pages.map(page => (
        <Link 
            key={page}
            href={`/admin/products?page=${page}`}
            className={`${currentPage == page ? " font-black" : ""} bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0`}
        >{page}</Link>
      ))}

      {hasNext && (
        <Link 
            href={`/admin/products?page=${currentPage + 1}`} 
            aria-label="Siguiente" 
            className=" bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0">
          &raquo;
        </Link>
      )}
    </nav>
  );
};

export default ProductsPagination;
