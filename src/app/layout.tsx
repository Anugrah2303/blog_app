"use client"

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ReduxProvider from "@/src/components/ReduxProvider";
import Navbar from "@/src/components/Navbar";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const metadata: Metadata = {
  title: "BlogHub – Modern Blog Platform",
  description: "A full-featured blog application built with Next.js and Redux Toolkit",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <ReduxProvider>
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <Toaster position="bottom-right" toastOptions={{
            style: { fontSize: "14px", borderRadius: "10px" }, success: { iconTheme: { primary: "#4F46E5", secondary: "#fff" } },
          }}
          />
        </ReduxProvider>
      </body>
    </html>
  );
}
