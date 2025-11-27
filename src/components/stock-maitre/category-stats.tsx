"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PieChart as PieIcon } from 'lucide-react';

interface CategoryStatsProps {
  data: {
    name: string;
    value: number;
  }[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.7rem] uppercase text-muted-foreground">
              {data.name}
            </span>
            <span className="font-bold text-muted-foreground">
              {new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(data.value)}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};


export function CategoryStats({ data }: CategoryStatsProps) {
  const chartData = data.filter(item => item.value > 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <PieIcon className="h-6 w-6 text-primary" />
          <CardTitle>Valeur par Catégorie</CardTitle>
        </div>
        <CardDescription>Répartition de la valeur de votre stock par catégorie.</CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="w-full h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ScrollArea className="h-[250px]">
                <div className="flex flex-col gap-4 pr-4">
                {data.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="text-sm text-muted-foreground">{item.name}</span>
                    </div>
                    <span className="font-semibold">
                        {new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(item.value)}
                    </span>
                    </div>
                ))}
                </div>
            </ScrollArea>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-8 h-[250px]">
            <p className="text-muted-foreground">Aucune donnée de catégorie à afficher.</p>
            <p className="text-sm text-muted-foreground">Ajoutez des produits avec des prix et des catégories.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
