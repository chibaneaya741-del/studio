"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { z } from 'zod';
import type { Product } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

const LOCAL_STORAGE_KEY = 'stockmaitre-data';

const ProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  quantity: z.number().min(0),
  price: z.number().optional(),
  category: z.string().optional(),
});

const ProductArraySchema = z.array(ProductSchema);

const sampleProducts: Product[] = [
    { id: 'sample-1', name: 'Eau minérale 1,5L', category: 'Boissons', quantity: 20, price: 50 },
    { id: 'sample-2', name: 'Soda 330ml', category: 'Boissons', quantity: 15, price: 70 },
    { id: 'sample-3', name: 'Café soluble 100g', category: 'Boissons', quantity: 5, price: 200 },
    { id: 'sample-4', name: 'Lait UHT 1L', category: 'Alimentation', quantity: 10, price: 80 },
    { id: 'sample-5', name: 'Pain complet', category: 'Alimentation', quantity: 12, price: 30 },
    { id: 'sample-6', name: 'Pâtes 500g', category: 'Alimentation', quantity: 8, price: 60 },
    { id: 'sample-7', name: 'Shampooing doux', category: 'Hygiène', quantity: 6, price: 120 },
    { id: 'sample-8', name: 'Savon liquide 250ml', category: 'Hygiène', quantity: 9, price: 100 },
    { id: 'sample-9', name: 'Dentifrice 75ml', category: 'Hygiène', quantity: 4, price: 150 },
    { id: 'sample-10', name: 'Papier toilette 4 rouleaux', category: 'Hygiène', quantity: 7, price: 80 },
];


export function useStock() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedData) {
        const parsedData = ProductArraySchema.safeParse(JSON.parse(storedData));
        if (parsedData.success) {
          setProducts(parsedData.data);
        } else {
          console.error("Invalid data in localStorage:", parsedData.error);
          setProducts(sampleProducts); // Load sample data if local is corrupt
        }
      } else {
        // No data in localStorage, load sample data
        setProducts(sampleProducts);
      }
    } catch (error) {
      console.error("Could not load data from localStorage", error);
      setProducts(sampleProducts);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(products));
      } catch (error) {
        console.error("Could not save data to localStorage", error);
      }
    }
  }, [products, isLoading]);

  const addProduct = useCallback((name: string, quantity: number, price?: number, category?: string) => {
    const existingProduct = products.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (existingProduct) {
      toast({
        variant: "destructive",
        title: "Erreur d'ajout",
        description: `Le produit "${name}" existe déjà.`,
      });
      return;
    }

    const newProduct: Product = {
      id: new Date().toISOString() + Math.random(),
      name,
      quantity,
      price,
      category,
    };
    setProducts(prev => [...prev, newProduct]);
    toast({
      title: "Succès",
      description: `Le produit "${name}" a été ajouté.`,
    });
  }, [products, toast]);

  const updateProductQuantity = useCallback((productId: string, newQuantity: number) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, quantity: newQuantity } : p
      )
    );
     toast({
      title: "Succès",
      description: "La quantité du produit a été mise à jour.",
    });
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    const productName = products.find(p => p.id === productId)?.name;
    setProducts(prev => prev.filter(p => p.id !== productId));
    if (productName) {
      toast({
        title: "Succès",
        description: `Le produit "${productName}" a été supprimé.`,
      });
    }
  }, [products, toast]);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    return products.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  const totalStockValue = useMemo(() => {
    return products.reduce((total, p) => {
      return total + (p.quantity * (p.price || 0));
    }, 0);
  }, [products]);

  const stockValueByCategory = useMemo(() => {
    const valueMap: { [key: string]: number } = {};
    products.forEach(p => {
      const category = p.category || 'Non classé';
      const value = p.quantity * (p.price || 0);
      if (valueMap[category]) {
        valueMap[category] += value;
      } else {
        valueMap[category] = value;
      }
    });
    return Object.entries(valueMap).map(([name, value]) => ({ name, value }));
  }, [products]);

  return {
    products,
    filteredProducts,
    setSearchTerm,
    addProduct,
    updateProductQuantity,
    deleteProduct,
    totalStockValue,
    stockValueByCategory,
    isLoading,
  };
}
