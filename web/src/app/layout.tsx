import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dealzyHeadline = Plus_Jakarta_Sans({
  variable: "--font-dealzy-headline",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dealzyBody = Inter({
  variable: "--font-dealzy-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dealzy | Find Deals Near You",
  description: "Find Deals. Near You. Right Now.",
  manifest: "/manifest.json",
};

import { SWKiller } from "@/components/SWKiller";

import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider signInFallbackRedirectUrl="/sync" signUpFallbackRedirectUrl="/sync">
      <html
        lang="en"
        className={`${dealzyHeadline.variable} ${dealzyBody.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <SWKiller />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
