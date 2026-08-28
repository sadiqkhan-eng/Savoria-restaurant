import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getCategories, getMenuItems } from "@/actions/menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatPrice } from "@/lib/utils";
import { Plus, Pencil } from "lucide-react";
import { DeleteMenuItemButton } from "./delete-menu-item-button";
import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";

export const metadata: Metadata = {
  title: "Menu Management",
  description: "Manage your restaurant menu",
};

export default async function AdminMenuPage() {
  const [categoriesResult, menuItemsResult] = await Promise.all([
    getCategories(),
    db.menuItem.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const categories = categoriesResult.categories || [];
  const menuItems = menuItemsResult || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Menu Management</h1>
          <p className="text-muted-foreground">
            Add, edit, and manage your menu items
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/menu/categories">
            <Button variant="outline">Manage Categories</Button>
          </Link>
          <Link href="/admin/menu/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </Link>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Items ({menuItems.length})</TabsTrigger>
          {categories.map((category) => (
            <TabsTrigger key={category.id} value={category.slug}>
              {category.name} (
              {menuItems.filter((item) => item.categoryId === category.id).length}
              )
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <MenuItemsGrid items={menuItems} />
        </TabsContent>

        {categories.map((category) => (
          <TabsContent key={category.id} value={category.slug} className="mt-6">
            <MenuItemsGrid
              items={menuItems.filter(
                (item) => item.categoryId === category.id
              )}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function MenuItemsGrid({
  items,
}: {
  items: Prisma.MenuItemGetPayload<{ include: { category: true } }>[];
}) {
  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No menu items found</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.id} className="overflow-hidden">
          <div className="relative h-40">
            <Image
              src={
                item.image ||
                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"
              }
              alt={item.name}
              fill
              className="object-cover"
            />
            {!item.isAvailable && (
              <Badge
                variant="destructive"
                className="absolute top-2 right-2"
              >
                Unavailable
              </Badge>
            )}
            {item.isFeatured && (
              <Badge className="absolute top-2 left-2">Featured</Badge>
            )}
          </div>
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {item.description}
                </p>
              </div>
              <span className="text-primary font-bold">
                {formatPrice(item.price)}
              </span>
            </div>
            <div className="flex items-center justify-between mt-4">
              <Badge variant="outline">{item.category?.name}</Badge>
              <div className="flex gap-2">
                <Link href={`/admin/menu/${item.id}/edit`}>
                  <Button variant="outline" size="sm">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </Link>
                <DeleteMenuItemButton itemId={item.id} itemName={item.name} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
