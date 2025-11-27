"use client";

import { useState } from "react";
import { useStock } from "@/hooks/use-stock";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductTable } from "@/components/stock-maitre/product-table";
import { AddProductDialog } from "@/components/stock-maitre/add-product-dialog";
import { CategoryStats } from "@/components/stock-maitre/category-stats";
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
    stockValueByCategory,
    isLoading,
  } = useStock();

  const handleAddProduct = (data: ProductFormData) => {
    addProduct(data.name, data.quantity, data.price, data.category);
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <header className="mb-8">
            <div className="flex items-center gap-3 mb-2">
                <Box className="h-10 w-10 text-primary" />
                <h1 className="text-4xl font-headline font-bold tracking-tight">StockMaître</h1>
            </div>
            <p className="text-muted-foreground">Votre solution simple et moderne pour une gestion de stock efficace.</p>
        </header>

        <main className="space-y-8">
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Valeur Totale du Stock</CardTitle>
                        <DollarSign className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(totalStockValue)}
                        </div>
                    </CardContent>
                </Card>
                 <div className="md:col-span-2">
                    <CategoryStats data={stockValueByCategory} />
                </div>
            </section>

            <Card className="w-full shadow-lg">
                <CardHeader>
                    <CardTitle>Liste des Produits</CardTitle>
                    <CardDescription>Gérez et suivez tous vos produits en stock.</CardDescription>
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
        </main>
      </div>
    </div>
  );
}
