import { z } from "zod";

export const OrderSchema = z.object({
  name: z.string().min(1, "El Nombre es Obligatorio"),
  total: z.number(),
  orderProducts: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      price: z.number(),
      quantity: z.number(),
      subtotal: z.number(),
    })
  ),
});

export const OrderIdSchema = z.object({
  orderId: z
    .string()
    .transform((value) => parseInt(value))
    .refine((value) => value > 0, { message: "Hay errores" }),
});

export const SearchProductSchema = z.object({
  search: z
    .string()
    .trim()
    .min(1, { message: "La busqueda no puede ir vacia" }),
});

export const ProductFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "El nombre es obligatorio" }),
  price: z
    .string()
    .transform((value) => parseFloat(value))
    .or(z.number())
    .refine((value) => value > 0, { message: "El precio es obligatorio" }),
  categoryId: z
    .string()
    .transform((value) => parseInt(value))
    .or(z.number())
    .refine((value) => value > 0, { message: "La categoria es obligatoria" }),
  image: z
    .string()
    .min(1, { message: "La imagen es obligatoria" }),
});
