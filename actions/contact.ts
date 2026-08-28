"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { revalidatePath } from "next/cache";

export async function submitContactForm(data: ContactInput) {
  try {
    const validatedData = contactSchema.parse(data);

    const message = await db.contactMessage.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        subject: validatedData.subject || null,
        message: validatedData.message,
      },
    });

    revalidatePath("/admin/messages");
    return { success: true, message };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return { error: "Failed to submit message. Please try again." };
  }
}

export async function getContactMessages() {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    const messages = await db.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });

    return { messages };
  } catch (error) {
    console.error("Error fetching messages:", error);
    return { error: "Failed to fetch messages" };
  }
}

export async function markMessageAsRead(id: string) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    await db.contactMessage.update({
      where: { id },
      data: { isRead: true },
    });

    revalidatePath("/admin/messages");
    return { success: true };
  } catch (error) {
    console.error("Error marking message as read:", error);
    return { error: "Failed to update message" };
  }
}

export async function deleteMessage(id: string) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    await db.contactMessage.delete({ where: { id } });

    revalidatePath("/admin/messages");
    return { success: true };
  } catch (error) {
    console.error("Error deleting message:", error);
    return { error: "Failed to delete message" };
  }
}
