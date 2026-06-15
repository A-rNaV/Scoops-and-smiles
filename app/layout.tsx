import type { Metadata } from "next"
import "./globals.css"
import { CartProvider } from "@/context/CartContext"
import { Toaster } from "@/components/ui/sonner"

export const metadata: Metadata = {
  title: "Scoops & Smiles",
  description: "Delicious ice cream for every smile"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f7fbf4]">
        <CartProvider>
          {children}
          <Toaster />
        </CartProvider>
      </body>
    </html>
  )
}