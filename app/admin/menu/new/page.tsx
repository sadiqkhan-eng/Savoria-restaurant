import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategories } from "@/actions/menu";
import { MenuItemForm } from "../menu-item-form";

export const metadata: Metadata = {
  title: "Add Menu Item",
  description: "Add a new menu item",
};

export default async function NewMenuItemPage() {
  const { categories } = await getCategories();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/menu">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Add Menu Item</h1>
          <p className="text-muted-foreground">Create a new menu item</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Menu Item Details</CardTitle>
        </CardHeader>
        <CardContent>
          <MenuItemForm categories={categories || []} />
        </CardContent>
      </Card>
    </div>
  );
}
