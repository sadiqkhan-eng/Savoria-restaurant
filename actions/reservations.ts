"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { reservationSchema, type ReservationInput } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import type { ReservationStatus } from "@prisma/client";

export async function createReservation(data: ReservationInput) {
  try {
    const session = await auth();
    if (!session) {
      return { error: "You must be logged in to make a reservation" };
    }

    const validatedData = reservationSchema.parse(data);

    const reservation = await db.reservation.create({
      data: {
        userId: session.user.id,
        date: new Date(validatedData.date),
        time: validatedData.time,
        guests: validatedData.guests,
        phone: validatedData.phone,
        notes: validatedData.notes || null,
        status: "PENDING",
      },
    });

    revalidatePath("/dashboard/reservations");
    revalidatePath("/admin/reservations");
    return { reservation };
  } catch (error) {
    console.error("Error creating reservation:", error);
    return { error: "Failed to create reservation" };
  }
}

export async function getUserReservations() {
  try {
    const session = await auth();
    if (!session) {
      return { error: "Unauthorized" };
    }

    const reservations = await db.reservation.findMany({
      where: { userId: session.user.id },
      orderBy: { date: "desc" },
    });

    return { reservations };
  } catch (error) {
    console.error("Error fetching reservations:", error);
    return { error: "Failed to fetch reservations" };
  }
}

export async function getAllReservations() {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const reservations = await db.reservation.findMany({
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: { date: "desc" },
    });

    return { reservations };
  } catch (error) {
    console.error("Error fetching reservations:", error);
    return { error: "Failed to fetch reservations" };
  }
}

export async function updateReservationStatus(id: string, status: ReservationStatus) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const reservation = await db.reservation.update({
      where: { id },
      data: { status },
    });

    revalidatePath("/admin/reservations");
    return { reservation };
  } catch (error) {
    console.error("Error updating reservation:", error);
    return { error: "Failed to update reservation" };
  }
}

export async function cancelReservation(id: string) {
  try {
    const session = await auth();
    if (!session) {
      return { error: "Unauthorized" };
    }

    const reservation = await db.reservation.findUnique({ where: { id } });
    if (!reservation) {
      return { error: "Reservation not found" };
    }

    if (reservation.userId !== session.user.id && session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    await db.reservation.update({
      where: { id },
      data: { status: "CANCELLED" },
    });

    revalidatePath("/dashboard/reservations");
    revalidatePath("/admin/reservations");
    return { success: true };
  } catch (error) {
    console.error("Error cancelling reservation:", error);
    return { error: "Failed to cancel reservation" };
  }
}

export async function deleteReservation(id: string) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    await db.reservation.delete({ where: { id } });

    revalidatePath("/admin/reservations");
    return { success: true };
  } catch (error) {
    console.error("Error deleting reservation:", error);
    return { error: "Failed to delete reservation" };
  }
}
