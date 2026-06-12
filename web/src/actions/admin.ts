"use server";

import { clerkClient } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";

export async function deleteUserAccount(clerkUserId: string) {
  if (!clerkUserId) return { success: false, error: "No user ID provided" };

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co';
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy';
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // 1. Hard Delete from Supabase first
    const { error } = await supabase.from('users').delete().eq('id', clerkUserId);
    if (error) {
      console.error("Supabase Delete Error:", error);
      return { success: false, error: "Failed to delete user data from Database" };
    }

    // 2. Eradicate from Clerk Auth
    await (await clerkClient()).users.deleteUser(clerkUserId);

    return { success: true };
  } catch (err: any) {
    console.error("Clerk Delete Error:", err);
    return { success: false, error: err.message };
  }
}
