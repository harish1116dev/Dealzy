import Page from "@/features/pages/page.tsx/Page";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  // If the user is already logged in, redirect them immediately to their dashboard
  const { userId } = await auth();
  if (userId) {
    redirect("/sync");
  }

  return <Page />;
}
