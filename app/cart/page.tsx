"use client"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import CartItem from "@/components/CartItem"
import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function CartPage() {
  const { cart } = useCart()

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const total = subtotal

  return (
    <>
      <Navbar />

      <main className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold olive">
          Your Cart
        </h1>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-xl bg-white p-8 text-center">
            <p>Your cart is empty.</p>
          </div>
        ) : (
          <>
            <div className="mt-8 space-y-4">
              {cart.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                />
              ))}
            </div>

            <div className="mt-10 rounded-xl bg-white p-6">
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="mt-2 flex justify-between text-xl font-bold olive">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <Button
                className="mt-6 w-full"
                onClick={() =>
                  toast.success("Thank you for your order!")
                }
              >
                Checkout
              </Button>
            </div>
          </>
        )}
      </main>

      <Footer />
    </>
  )
}