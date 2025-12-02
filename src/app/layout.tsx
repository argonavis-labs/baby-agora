import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getTenant, getTenantCSSVariables } from "@/lib/tenant";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export function generateMetadata(): Metadata {
  const tenant = getTenant();
  return {
    title: tenant.title,
    description: tenant.pages.home.description,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tenant = getTenant();
  const cssVariables = getTenantCSSVariables(tenant);

  return (
    <html lang="en" style={cssVariables}>
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="mx-auto max-w-[1280px] w-full px-4 sm:px-8 py-4 flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
