import { z } from 'zod';

export type Product = {
  id: string;
  name: string;
  quantity: number;
  price?: number;
  category?: string;
};

export const productFormSchema = z.object({
  name: z.string().min(1, { message: "Le nom du produit est requis." }),
  quantity: z.coerce.number().int({ message: "La quantité doit être un nombre entier." }).min(0, { message: "La quantité ne peut pas être négative." }),
  price: z.coerce.number().min(0, { message: "Le prix ne peut pas être négatif." }).optional(),
  category: z.string().optional(),
});

export type ProductFormData = z.infer<typeof productFormSchema>;
