"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const TTS_SERVICE_URL =
  process.env.TTS_SERVICE_URL || "http://tts-service:8000";

export async function updateApiKey(apiKey: string) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return { success: false, error: "Unauthorized" };
    }

    // Call TTS service to set the key
    const res = await fetch(`${TTS_SERVICE_URL}/config/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ apiKey }),
    });

    if (!res.ok) {
      throw new Error("Failed to update API key on TTS service");
    }

    return { success: true };
  } catch (error) {
    console.error("Error updating API key:", error);
    return { success: false, error: "Failed to update API key" };
  }
}

export async function getApiKey() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return { success: false, error: "Unauthorized" };
    }

    // Call TTS service to check config
    const res = await fetch(`${TTS_SERVICE_URL}/config/check`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return { success: false, error: "Failed to fetch config" };
    }

    const data = await res.json();
    return { success: true, apiKey: data.apiKey };
  } catch (error) {
    console.error("Error fetching API key:", error);
    return { success: false, error: "Failed to fetch API key" };
  }
}
