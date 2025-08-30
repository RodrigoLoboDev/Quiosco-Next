"use client"
import { Category } from "@prisma/client"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"

type CategoryIconsProps = {
  category: Category
}

const CategoryIcons = ({ category }: CategoryIconsProps) => {

  const params = useParams<{ slug: string }>()

  return (
    <div className={`flex items-center gap-4 w-full border-t border-gray-200 p-3 last-of-type:border-b ${params.slug == category.slug ? "bg-amber-500" : ""}`}>
      <div className=" w-16 h-16 relative">
        <Image
          fill
          src={`/icon_${category.slug}.svg`}
          // hace referencia a public
          alt={category.name}
        />
      </div>
      <Link
        href={`/order/${category.slug}`}
        className=" font-bold text-xl"
      >{category.name}</Link>
    </div>
  )
}

export default CategoryIcons