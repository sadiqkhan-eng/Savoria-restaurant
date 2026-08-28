"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { orderSchema, type OrderInput } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import type { OrderStatus } from "@prisma/client";

export async function createOrder(data: OrderInput) {
  try {
    const session = await auth();
    if (!session) {
      return { error: "You must be logged in to place an order" };
    }

    const validatedData = orderSchema.parse(data);

    // Calculate total
    const menuItemIds = validatedData.items.map((item) => item.menuItemId);
    const menuItems = await db.menuItem.findMany({
      where: { id: { in: menuItemIds } },
    });

    const itemsWithPrices = validatedData.items.map((item) => {
      const menuItem = menuItems.find((mi) => mi.id === item.menuItemId);
      if (!menuItem) {
        throw new Error(`Menu item not found: ${item.menuItemId}`);
      }
      return {
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: menuItem.price,
      };
    });

    const total = itemsWithPrices.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await db.order.create({
      data: {
        userId: session.user.id,
        total,
        notes: validatedData.notes || null,
        address: validatedData.address,
        phone: validatedData.phone,
        status: "PENDING",
        items: {
          create: itemsWithPrices,
        },
      },
      include: {
        items: {
          include: { menuItem: true },
        },
      },
    });

    revalidatePath("/dashboard/orders");
    revalidatePath("/admin/orders");
    return { order };
  } catch (error) {
    console.error("Error creating order:", error);
    return { error: "Failed to create order" };
  }
}

export async function getUserOrders() {
  try {
    const session = await auth();
    if (!session) {
      return { error: "Unauthorized" };
    }

    const orders = await db.order.findMany({
      where: { userId: session.user.id },
      include: {
        items: {
          include: { menuItem: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return { orders };
  } catch (error) {
    console.error("Error fetching orders:", error);
    return { error: "Failed to fetch orders" };
  }
}

export async function getAllOrders() {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const orders = await db.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: {
          include: { menuItem: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return { orders };
  } catch (error) {
    console.error("Error fetching orders:", error);
    return { error: "Failed to fetch orders" };
  }
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const order = await db.order.update({
      where: { id },
      data: { status },
    });

    revalidatePath("/admin/orders");
    return { order };
  } catch (error) {
    console.error("Error updating order:", error);
    return { error: "Failed to update order" };
  }
}

export async function cancelOrder(id: string) {
  try {
    const session = await auth();
    if (!session) {
      return { error: "Unauthorized" };
    }

    const order = await db.order.findUnique({ where: { id } });
    if (!order) {
      return { error: "Order not found" };
    }

    if (order.userId !== session.user.id && session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    if (order.status !== "PENDING") {
      return { error: "Can only cancel pending orders" };
    }

    await db.order.update({
      where: { id },
      data: { status: "CANCELLED" },
    });

    revalidatePath("/dashboard/orders");
    revalidatePath("/admin/orders");
    return { success: true };
  } catch (error) {
    console.error("Error cancelling order:", error);
    return { error: "Failed to cancel order" };
  }
}
