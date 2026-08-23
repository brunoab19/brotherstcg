import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

import {
  CartProvider,
} from "@/context/CartContext";

const poppins = Poppins({
  subsets: ["latin"],
  weight: [
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
});

export const metadata: Metadata = {
  title: "Brothers TCG",
  description:
    "Trading Card Game Store",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={poppins.className}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}