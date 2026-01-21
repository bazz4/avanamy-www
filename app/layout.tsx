import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Avanamy - API Dependency Intelligence",
  description:
    "Catch breaking API changes before production does. Avanamy monitors your APIs, detects changes, and shows exactly which code will break.",
  keywords: [
    "API monitoring",
    "breaking changes",
    "OpenAPI",
    "API dependency",
    "contract testing",
  ],
  authors: [{ name: "Avanamy" }],
  icons: {
    icon: "/avanamy-logo.svg",
  },
  openGraph: {
    title: "Avanamy - API Dependency Intelligence",
    description:
      "Catch breaking API changes before production does. Know exactly which code breaks, where, and why.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
