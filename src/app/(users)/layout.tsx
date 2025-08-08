import type React from "react";
import type { Metadata } from "next/types";
import { Inter } from "next/font/google";
import { PageProvider } from "@/src/contexts/pageProvider";
import { Sidebar } from "@/src/components/layout/sidebar";
import { Navbar } from "@/src/components/layout/navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fling - Financial Dashboard",
  description: "Financial management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <PageProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 ml-64 ">
              {/* <Navbar /> */}
              <main className="p-4 md:p-6 md:px-8">{children}</main>
            </div>
          </div>
        </PageProvider>
      </body>
    </html>
  );
}
