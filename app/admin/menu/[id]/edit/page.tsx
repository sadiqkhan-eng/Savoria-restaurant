import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategories } from "@/actions/menu";
import { db } from "@/lib/db";
import { MenuItemForm } from "../../menu-item-form";

export const metadata: Metadata = {
  title: "Edit Menu Item",
  description: "Edit an existing menu item",
};

interface EditMenuItemPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditMenuItemPage({
  params,
}: EditMenuItemPageProps) {
  const { id } = await params;
  const [{ categories }, menuItem] = await Promise.all([
    getCategories(),
    db.menuItem.findUnique({ where: { id } }),
  ]);

  if (!menuItem) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/menu">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Edit Menu Item</h1>
          <p className="text-muted-foreground">Update {menuItem.name}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Menu Item Details</CardTitle>
        </CardHeader>
        <CardContent>
          <MenuItemForm categories={categories || []} menuItem={menuItem} />
        </CardContent>
      </Card>
    </div>
  );
}
