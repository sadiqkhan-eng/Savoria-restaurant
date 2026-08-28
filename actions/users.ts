"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { profileSchema, type ProfileInput } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import type { Role } from "@prisma/client";

export async function updateProfile(data: ProfileInput) {
  try {
    const session = await auth();
    if (!session) {
      return { error: "Unauthorized" };
    }

    const validatedData = profileSchema.parse(data);

    const user = await db.user.update({
      where: { id: session.user.id },
      data: {
        name: validatedData.name,
        phone: validatedData.phone || null,
        address: validatedData.address || null,
      },
    });

    revalidatePath("/dashboard");
    return { user };
  } catch (error) {
    console.error("Error updating profile:", error);
    return { error: "Failed to update profile" };
  }
}

export async function getProfile() {
  try {
    const session = await auth();
    if (!session) {
      return { error: "Unauthorized" };
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        phone: true,
        address: true,
        role: true,
        createdAt: true,
      },
    });

    return { user };
  } catch (error) {
    console.error("Error fetching profile:", error);
    return { error: "Failed to fetch profile" };
  }
}

export async function getAllUsers() {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const users = await db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        createdAt: true,
        _count: {
          select: { orders: true, reservations: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return { users };
  } catch (error) {
    console.error("Error fetching users:", error);
    return { error: "Failed to fetch users" };
  }
}

export async function updateUserRole(id: string, role: Role) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    if (id === session.user.id) {
      return { error: "Cannot change your own role" };
    }

    const user = await db.user.update({
      where: { id },
      data: { role },
    });

    revalidatePath("/admin/users");
    return { user };
  } catch (error) {
    console.error("Error updating user role:", error);
    return { error: "Failed to update user role" };
  }
}

export async function deleteUser(id: string) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    if (id === session.user.id) {
      return { error: "Cannot delete your own account" };
    }

    await db.user.delete({ where: { id } });

    revalidatePath("/admin/users");
    return { success: true };
  } catch (error) {
    console.error("Error deleting user:", error);
    return { error: "Failed to delete user" };
  }
}

export async function getAdminStats() {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const [
      totalUsers,
      totalOrders,
      totalReservations,
      totalMenuItems,
      pendingReservations,
      pendingOrders,
      recentOrders,
      totalRevenue,
    ] = await Promise.all([
      db.user.count(),
      db.order.count(),
      db.reservation.count(),
      db.menuItem.count(),
      db.reservation.count({ where: { status: "PENDING" } }),
      db.order.count({ where: { status: "PENDING" } }),
      db.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { name: true, email: true } },
          items: true,
        },
      }),
      db.order.aggregate({
        where: { status: { not: "CANCELLED" } },
        _sum: { total: true },
      }),
    ]);

    return {
      stats: {
        totalUsers,
        totalOrders,
        totalReservations,
        totalMenuItems,
        pendingReservations,
        pendingOrders,
        recentOrders,
        totalRevenue: totalRevenue._sum.total || 0,
      },
    };
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return { error: "Failed to fetch statistics" };
  }
}
