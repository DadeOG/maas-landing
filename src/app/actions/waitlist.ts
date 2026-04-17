"use server";

import { getSupabaseServerClient } from "@/lib/supabase";

export type WaitlistResult =
  | { status: "success" }
  | { status: "invalid_email" }
  | { status: "duplicate" }
  | { status: "network_error"; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function joinWaitlist(email: string): Promise<WaitlistResult> {
  const trimmed = email.trim().toLowerCase();

  if (!EMAIL_REGEX.test(trimmed)) {
    return { status: "invalid_email" };
  }

  try {
    const supabase = await getSupabaseServerClient();
    const { error } = await supabase
      .from("waitlist")
      .insert({ email: trimmed, source: "landing" });

    if (error) {
      // Postgres unique_violation -> already on the list.
      if (error.code === "23505") {
        return { status: "duplicate" };
      }
      return { status: "network_error", message: error.message };
    }

    return { status: "success" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    return { status: "network_error", message };
  }
}
