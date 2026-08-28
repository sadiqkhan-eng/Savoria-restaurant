"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { menuItemSchema, categorySchema, type MenuItemInput, type CategoryInput } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function getCategories() {
  try {
    const categories = await db.category.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: {
          select: { menuItems: true },
        },
      },
    });
    return { categories };
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { error: "Failed to fetch categories" };
  }
}

export async function getMenuItems(categorySlug?: string, search?: string) {
  try {
    const where: Record<string, unknown> = {
      isAvailable: true,
    };

    if (categorySlug && categorySlug !== "all") {
      where.category = { slug: categorySlug };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const menuItems = await db.menuItem.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });

    return { menuItems };
  } catch (error) {
    console.error("Error fetching menu items:", error);
    return { error: "Failed to fetch menu items" };
  }
}

export async function getFeaturedMenuItems() {
  try {
    const menuItems = await db.menuItem.findMany({
      where: {
        isAvailable: true,
        isFeatured: true,
      },
      include: { category: true },
      take: 6,
    });
    return { menuItems };
  } catch (error) {
    console.error("Error fetching featured items:", error);
    return { error: "Failed to fetch featured items" };
  }
}

export async function getMenuItem(slug: string) {
  try {
    const menuItem = await db.menuItem.findUnique({
      where: { slug },
      include: { category: true },
    });
    return { menuItem };
  } catch (error) {
    console.error("Error fetching menu item:", error);
    return { error: "Failed to fetch menu item" };
  }
}

export async function createMenuItem(data: MenuItemInput) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const validatedData = menuItemSchema.parse(data);
    const slug = slugify(validatedData.name);

    const existingItem = await db.menuItem.findUnique({ where: { slug } });
    if (existingItem) {
      return { error: "A menu item with this name already exists" };
    }

    const menuItem = await db.menuItem.create({
      data: {
        name: validatedData.name,
        slug,
        description: validatedData.description || null,
        price: validatedData.price,
        image: validatedData.image || null,
        categoryId: validatedData.categoryId,
        isAvailable: validatedData.isAvailable,
        isFeatured: validatedData.isFeatured,
      },
    });

    revalidatePath("/menu");
    revalidatePath("/admin/menu");
    return { menuItem };
  } catch (error) {
    console.error("Error creating menu item:", error);
    return { error: "Failed to create menu item" };
  }
}

export async function updateMenuItem(id: string, data: MenuItemInput) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const validatedData = menuItemSchema.parse(data);
    const slug = slugify(validatedData.name);

    const existingItem = await db.menuItem.findFirst({
      where: { slug, NOT: { id } },
    });
    if (existingItem) {
      return { error: "A menu item with this name already exists" };
    }

    const menuItem = await db.menuItem.update({
      where: { id },
      data: {
        name: validatedData.name,
        slug,
        description: validatedData.description || null,
        price: validatedData.price,
        image: validatedData.image || null,
        categoryId: validatedData.categoryId,
        isAvailable: validatedData.isAvailable,
        isFeatured: validatedData.isFeatured,
      },
    });

    revalidatePath("/menu");
    revalidatePath("/admin/menu");
    return { menuItem };
  } catch (error) {
    console.error("Error updating menu item:", error);
    return { error: "Failed to update menu item" };
  }
}

export async function deleteMenuItem(id: string) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    await db.menuItem.delete({ where: { id } });

    revalidatePath("/menu");
    revalidatePath("/admin/menu");
    return { success: true };
  } catch (error) {
    console.error("Error deleting menu item:", error);
    return { error: "Failed to delete menu item" };
  }
}

export async function createCategory(data: CategoryInput) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const validatedData = categorySchema.parse(data);
    const slug = slugify(validatedData.name);

    const existingCategory = await db.category.findUnique({ where: { slug } });
    if (existingCategory) {
      return { error: "A category with this name already exists" };
    }

    const category = await db.category.create({
      data: {
        name: validatedData.name,
        slug,
        description: validatedData.description || null,
        image: validatedData.image || null,
      },
    });

    revalidatePath("/menu");
    revalidatePath("/admin/menu");
    return { category };
  } catch (error) {
    console.error("Error creating category:", error);
    return { error: "Failed to create category" };
  }
}

export async function updateCategory(id: string, data: CategoryInput) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const validatedData = categorySchema.parse(data);
    const slug = slugify(validatedData.name);

    const existingCategory = await db.category.findFirst({
      where: { slug, NOT: { id } },
    });
    if (existingCategory) {
      return { error: "A category with this name already exists" };
    }

    const category = await db.category.update({
      where: { id },
      data: {
        name: validatedData.name,
        slug,
        description: validatedData.description || null,
        image: validatedData.image || null,
      },
    });

    revalidatePath("/menu");
    revalidatePath("/admin/menu");
    return { category };
  } catch (error) {
    console.error("Error updating category:", error);
    return { error: "Failed to update category" };
  }
}

export async function deleteCategory(id: string) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const itemCount = await db.menuItem.count({ where: { categoryId: id } });
    if (itemCount > 0) {
      return { error: "Cannot delete category with menu items" };
    }

    await db.category.delete({ where: { id } });

    revalidatePath("/menu");
    revalidatePath("/admin/menu");
    return { success: true };
  } catch (error) {
    console.error("Error deleting category:", error);
    return { error: "Failed to delete category" };
  }
}
