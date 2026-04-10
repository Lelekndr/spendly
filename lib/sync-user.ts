import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "./prisma";

export async function syncCurrentUser() {
  try {
    const clerkUser = await currentUser();

    if (!clerkUser) {
      return null;
    }

    const email = clerkUser.emailAddresses[0]?.emailAddress;

    if (!email) {
      throw new Error("User email not found");
    }

    const user = await prisma.user.upsert({
      where: { clerkUserId: clerkUser.id },
      update: {
        email,
        name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim(),
        image: clerkUser.imageUrl,
      },
      create: {
        clerkUserId: clerkUser.id,
        email,
        name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim(),
        image: clerkUser.imageUrl,
      },
    });

    return user;
  } catch (error) {
    console.error("Error syncing user:", error);
    throw error;
  }
}