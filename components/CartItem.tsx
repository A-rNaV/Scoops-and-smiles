"use client"

import { Button } from "@/components/ui/button"
import { CartItemType } from "@/types"
import { useCart } from "@/context/CartContext"

export default function CartItem({
  item
}: {
  item: CartItemType
}) {
  const {
    increase,
    decrease,
    removeFromCart
  } = useCart()

  return (
    <div className="bg-white p-4 rounded-xl flex justify-between items-center">
      <div>
        <h3 className="font-bold">
          {item.name}
        </h3>
        <p>₹{item.price}</p>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() =>
            decrease(item.id)
          }
        >
          -
        </Button>

        <span>{item.quantity}</span>

        <Button
          onClick={() =>
            increase(item.id)
          }
        >
          +
        </Button>

        <Button
          variant="destructive"
          onClick={() =>
            removeFromCart(item.id)
          }
        >
          Remove
        </Button>
      </div>
    </div>
  )
}