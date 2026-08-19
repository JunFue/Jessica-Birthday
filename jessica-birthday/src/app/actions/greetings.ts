"use server";

import { cookies } from "next/headers";
import { supabasePublic, supabaseAdmin } from "@/lib/supabase";
import type { ActionResult, Greeting, AvatarColor } from "@/lib/types";

const AVATAR_COLOR_OPTIONS: AvatarColor[] = [
  "rose",
  "amber",
  "violet",
  "emerald",
  "sky",
  "fuchsia",
];

function getRandomColor(): AvatarColor {
  return AVATAR_COLOR_OPTIONS[
    Math.floor(Math.random() * AVATAR_COLOR_OPTIONS.length)
  ];
}

export async function submitGreeting(formData: FormData): Promise<ActionResult> {
  const sender_name = (formData.get("sender_name") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();
  const favorite_memory =
    (formData.get("favorite_memory") as string)?.trim() || null;

  if (!sender_name || !message) {
    return { success: false, error: "Name and message are required." };
  }

  if (sender_name.length > 100) {
    return { success: false, error: "Name is too long (max 100 characters)." };
  }

  if (message.length > 2000) {
    return {
      success: false,
      error: "Message is too long (max 2000 characters).",
    };
  }

  const { error } = await supabasePublic.from("greetings").insert([
    {
      sender_name,
      message,
      favorite_memory,
      avatar_color: getRandomColor(),
    },
  ]);

  if (error) {
    console.error("Greeting submission error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }

  return { success: true };
}

export async function verifyPin(pin: string): Promise<ActionResult> {
  if (pin === process.env.VAULT_PIN) {
    const cookieStore = await cookies();
    cookieStore.set("vault_unlocked", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });
    return { success: true };
  }
  return { success: false, error: "Incorrect PIN. Try again!" };
}

export async function fetchVaultGreetings(): Promise<Greeting[]> {
  const cookieStore = await cookies();
  const isUnlocked = cookieStore.get("vault_unlocked")?.value === "true";

  if (!isUnlocked) {
    throw new Error("Unauthorized");
  }

  const { data, error } = await supabaseAdmin
    .from("greetings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Fetch greetings error:", error);
    throw new Error("Failed to load messages.");
  }

  return (data as Greeting[]) || [];
}

export async function checkVaultAccess(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("vault_unlocked")?.value === "true";
}
