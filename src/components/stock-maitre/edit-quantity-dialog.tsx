"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import type { Product } from "@/lib/types";
import { productFormSchema } from "@/lib/types";
import { z } from "zod";

const editSchema = productFormSchema.pick({ quantity: true });
type EditFormData = z.infer<typeof editSchema>;

interface EditQuantityDialogProps {
  children: React.ReactNode;
  product: Product;
  onSave: (data: EditFormData) => void;
}

export function EditQuantityDialog({ children, product, onSave }: EditQuantityDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<EditFormData>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      quantity: product.quantity,
    },
  });

  const onSubmit = (data: EditFormData) => {
    onSave(data);
    setIsOpen(false);
  };
  
  // Sync default value if product prop changes while dialog is open
  // This is good practice if the parent component might re-render with new data
  useState(() => {
    form.reset({ quantity: product.quantity });
  });

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Modifier la quantité</DialogTitle>
          <DialogDescription>
            Mettre à jour la quantité en stock pour <span className="font-semibold text-foreground">{product.name}</span>.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem className="grid grid-cols-4 items-center gap-4">
                  <FormLabel className="text-right">Nouvelle Quantité</FormLabel>
                  <FormControl>
                    <Input {...field} type="number" className="col-span-3" autoFocus />
                  </FormControl>
                  <div className="col-start-2 col-span-3">
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Mettre à jour</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
