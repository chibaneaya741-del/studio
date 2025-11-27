"use client";

import { useState } from "react";
import { useStock } from "@/hooks/use-stock";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductTable } from "@/components/stock-maitre/product-table";
import { AddProductDialog } from "@/components/stock-maitre/add-product-dialog";
import { Box, DollarSign, Plus, Search, Loader2 } from "lucide-react";
import type { ProductFormData } from "@/lib/types";


export default function StockMaitrePage() {
  const {
    filteredProducts,
    addProduct,
    updateProductQuantity,
    deleteProduct,
    setSearchTerm,
    totalStockValue,
    isLoading,
  } = useStock();

  const handleAddProduct = (data: ProductFormData) => {
    addProduct(data.name, data.quantity, data.price, data.category);
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Card className="w-full max-w-7xl mx-auto shadow-lg">
          <CardHeader className="flex-wrap gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <Box className="h-8 w-8 text-primary" />
                <CardTitle className="text-3xl font-headline tracking-tight">StockMaître</CardTitle>
              </div>
              <CardDescription className="mt-2">
                Votre solution simple pour une gestion de stock efficace.
              </CardDescription>
            </div>
            <div className="flex items-center justify-center rounded-lg bg-secondary p-4 text-secondary-foreground">
              <DollarSign className="h-6 w-6 mr-2" />
              <div>
                <div className="text-sm font-medium text-muted-foreground">Valeur Totale du Stock</div>
                <div className="text-2xl font-bold">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(totalStockValue)}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par nom, catégorie..."
                  className="pl-10"
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Rechercher un produit"
                />
              </div>
              <AddProductDialog onSave={handleAddProduct}>
                <Button className="w-full sm:w-auto">
                  <Plus className="mr-2 h-5 w-5" />
                  Ajouter un produit
                </Button>
              </AddProductDialog>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-4 text-lg">Chargement du stock...</span>
              </div>
            ) : (
              <ProductTable
                products={filteredProducts}
                onUpdateQuantity={updateProductQuantity}
                onDeleteProduct={deleteProduct}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
