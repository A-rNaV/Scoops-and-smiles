"use client"

import {
  createContext,
  useContext,
  useState,
  ReactNode
} from "react"

import { Flavour, CartItemType } from "@/types"

interface CartContextType {
  cart: CartItemType[]
  addToCart: (item: Flavour) => void
  removeFromCart: (id: number) => void
  increase: (id: number) => void
  decrease: (id: number) => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({
  children
}: {
  children: ReactNode
}) {
  const [cart, setCart] = useState<CartItemType[]>([])

  const addToCart = (item: Flavour) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id)

      if (exists) {
        return prev.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }

      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (id: number) =>
    setCart(prev => prev.filter(i => i.id !== id))

  const increase = (id: number) =>
    setCart(prev =>
      prev.map(i =>
        i.id === id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    )

  const decrease = (id: number) =>
    setCart(prev =>
      prev
        .map(i =>
          i.id === id
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter(i => i.quantity > 0)
    )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increase,
        decrease
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () =>
  useContext(CartContext)!