import { currentUser } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { ProfileClient } from "./ProfileClient";

export default async function Page() {
  const user = await currentUser();
  if (!user) {
    redirect("/login");
  }

  // Fetch their phone number from Supabase as we stored it there
  let phone = "Not set";
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  
  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data } = await supabase.from("users").select("phone").eq("id", user.id).single();
    if (data?.phone) {
      phone = data.phone;
    }
  }

  const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Dealzy Shopper";
  const emailAddress = user.emailAddresses[0]?.emailAddress || "Not Provided";

  return (
    <ProfileClient 
      fullName={fullName}
      email={emailAddress}
      phone={phone}
      imageUrl={user.imageUrl}
    />
  );
}
