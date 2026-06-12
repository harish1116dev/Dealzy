"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";

// Helper to get Supabase client bypassing RLS (using Service Key) for admin operations
function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseKey) return null;
  return createClient(supabaseUrl, supabaseKey);
}

export async function assignRoleAction(role: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  
  const clerk = await clerkClient();
  await clerk.users.updateUserMetadata(userId, {
    unsafeMetadata: { role } // we set unsafe metadata, which sync/page.tsx picks up and moves to publicMetadata
  });
  
  return { success: true };
}

export async function completeUserOnboardingAction(phone: string, name: string, age: number, lat?: number, lng?: number) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const clerk = await clerkClient();
  await clerk.users.updateUserMetadata(userId, {
    publicMetadata: { role: "user", onboarded: true }
  });

  const supabase = getSupabaseClient();
  if (supabase) {
    const clerkUser = await clerk.users.getUser(userId);
    const email = clerkUser.emailAddresses[0]?.emailAddress || "unknown@example.com";
    
    // Reverse geocode to get the city name for the 'location' column
    let locationName = null;
    if (lat && lng) {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`, {
          headers: { "User-Agent": "Dealzy-App/1.0" }
        });
        if (res.ok) {
          const data = await res.json();
          locationName = data.address?.city || data.address?.town || data.address?.state_district || data.address?.state || "Unknown Region";
        }
      } catch (err) {
        console.warn("Failed to reverse geocode:", err);
      }
    }

    // We use upsert so that if the webhook is lagging, we still guarantee the row is created!
    const { error } = await supabase
      .from("users")
      .upsert({ 
         id: userId, 
         phone: phone, 
         name: name, 
         age: age,
         email: email,
         location: locationName,
         latitude: lat,
         longitude: lng
      }, { onConflict: "id" });

    if (error) {
      console.error("Failed to update user in Supabase:", error);
      throw new Error("Failed to save data to Supabase. " + error.message);
    }
  }

  return { success: true };
}

export async function completeShopOnboardingAction(shopData: any) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const clerk = await clerkClient();
  await clerk.users.updateUserMetadata(userId, {
    publicMetadata: { role: "shop", onboarded: true }
  });

  const supabase = getSupabaseClient();
  if (supabase) {
    // In future: update shops table with shopData
    console.log("Mock saving shop data for user", userId, shopData);
  }

  return { success: true };
}

export async function completeBrandOnboardingAction(brandData: any) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const clerk = await clerkClient();
  await clerk.users.updateUserMetadata(userId, {
    publicMetadata: { role: "brand", onboarded: true }
  });

  const supabase = getSupabaseClient();
  if (supabase) {
    // In future: update brands table with brandData
    console.log("Mock saving brand data for user", userId, brandData);
  }

  return { success: true };
}
