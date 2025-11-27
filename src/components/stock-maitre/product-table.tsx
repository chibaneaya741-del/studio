"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, PackageSearch, Pencil, Trash2, Folder } from "lucide-react";
import type { Product } from "@/lib/types";
import { EditQuantityDialog } from "./edit-quantity-dialog";
import { DeleteProductDialog } from "./delete-product-dialog";
import { productFormSchema } from "@/lib/types";
import { z } from "zod";

interface ProductTableProps {
  products: Product[];
  onUpdateQuantity: (productId: string, newQuantity: number) => void;
  onDeleteProduct: (productId: string) => void;
}

const editSchema = productFormSchema.pick({ quantity: true });

export function ProductTable({ products, onUpdateQuantity, onDeleteProduct }: ProductTableProps) {

  const handleUpdate = (productId: string) => (data: z.infer<typeof editSchema>) => {
    onUpdateQuantity(productId, data.quantity);
  };

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg p-12">
        <PackageSearch className="h-16 w-16 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold">Aucun produit trouvé</h3>
        <p className="mt-2 text-muted-foreground">Commencez par ajouter un nouveau produit à votre stock.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableCaption>Liste de tous les produits en stock.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[30%]">Nom du produit</TableHead>
            <TableHead className="w-[20%]">Catégorie</TableHead>
            <TableHead className="text-center">Quantité</TableHead>
            <TableHead className="text-right">Prix Unitaire</TableHead>
            <TableHead className="text-right">Valeur Totale</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id} className="transition-colors hover:bg-muted/50">
              <TableCell className="font-medium">{product.name}</TableCell>
              <TableCell>
                {product.category ? (
                   <Badge variant="outline" className="flex items-center gap-1.5 w-fit">
                    <Folder className="h-3 w-3" />
                    {product.category}
                  </Badge>
                ) : (
                  <span className="text-muted-foreground">N/A</span>
                )}
              </TableCell>
              <TableCell className="text-center">
                {product.quantity < 5 ? (
                  <Badge variant="destructive" className="flex items-center justify-center gap-1 w-fit mx-auto">
                    <AlertTriangle className="h-3 w-3" />
                    {product.quantity} (Faible)
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="font-normal">{product.quantity}</Badge>
                )}
              </TableCell>
              <TableCell className="text-right">
                {product.price !== undefined ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(product.price) : 'N/A'}
              </TableCell>
              <TableCell className="text-right font-semibold">
                {product.price !== undefined ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(product.quantity * product.price) : 'N/A'}
              </TableCell>
              <TableCell className="text-center">
                <div className="flex items-center justify-center gap-2">
                   <EditQuantityDialog product={product} onSave={handleUpdate(product.id)}>
                    <Button variant="ghost" size="icon" aria-label={`Modifier la quantité de ${product.name}`}>
                      <Pencil className="h-4 w-4 text-blue-500" />
                    </Button>
                  </EditQuantityDialog>
                  <DeleteProductDialog productName={product.name} onConfirm={() => onDeleteProduct(product.id)}>
                    <Button variant="ghost" size="icon" aria-label={`Supprimer ${product.name}`}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </DeleteProductDialog>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
