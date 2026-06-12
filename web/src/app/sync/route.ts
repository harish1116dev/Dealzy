import { auth, currentUser, clerkClient } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const baseUrl = req.nextUrl.origin;

  function hardRedirect(path: string) {
    return NextResponse.redirect(new URL(path, baseUrl), 307);
  }

  try {
    const { userId } = await auth();

    if (!userId) {
      return hardRedirect("/login");
    }

    let user;
    try {
      user = await currentUser();
    } catch (err) {
      console.warn("Clerk currentUser() threw an error:", err);
    }

    if (!user) {
      return hardRedirect("/login");
    }

    const userEmail = user.emailAddresses[0]?.emailAddress;

    // 1. Check if user is an Admin in Supabase
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

    if (supabaseUrl && supabaseServiceKey && userEmail) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      const { data: adminData } = await supabase
        .from("Admins")
        .select("email")
        .eq("email", userEmail)
        .maybeSingle();

      if (adminData && adminData.email === userEmail) {
        if (user.publicMetadata?.role !== "admin") {
          const clerk = await clerkClient();
          await clerk.users.updateUserMetadata(userId, {
            publicMetadata: { role: "admin" },
          });
        }
        return hardRedirect("/admin");
      }
    }

    // Fetch fresh user from Clerk API to avoid stale JWT tokens
    const clerk = await clerkClient();
    const freshUser = await clerk.users.getUser(userId);

    const explicitRole = (freshUser.publicMetadata?.role ||
      freshUser.unsafeMetadata?.role) as string | undefined;
    const isOnboarded = freshUser.publicMetadata?.onboarded === true;

    if (explicitRole) {
      // Promote unsafeMetadata role to publicMetadata
      if (!freshUser.publicMetadata?.role && freshUser.unsafeMetadata?.role) {
        await clerk.users.updateUserMetadata(userId, {
          publicMetadata: { role: explicitRole },
          unsafeMetadata: {},
        });
      }

      if (isOnboarded) {
        if (explicitRole === "shop") return hardRedirect("/dashboard/shop");
        if (explicitRole === "brand") return hardRedirect("/dashboard/brand");
        if (explicitRole === "user") return hardRedirect("/map");
        if (explicitRole === "admin") return hardRedirect("/admin");
      } else {
        if (explicitRole === "shop") return hardRedirect("/onboarding/shop");
        if (explicitRole === "brand") return hardRedirect("/onboarding/brand");
        if (explicitRole === "user") return hardRedirect("/onboarding/user");
        if (explicitRole === "admin") return hardRedirect("/admin");
      }
    }

    // Fallback: no role assigned yet
    return hardRedirect("/onboarding/role-select");
  } catch (err) {
    console.error("Sync route error:", err);
    return hardRedirect("/login");
  }
}
