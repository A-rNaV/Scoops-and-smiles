"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Flavour } from "@/types"
import { useCart } from "@/context/CartContext"

export default function FlavourCard({
  flavour
}: {
  flavour: Flavour
}) {
  const { addToCart } = useCart()

  return (
    <Card className="max-w-sm mx-auto">
      <CardContent className="p-4">
        <img
            src={flavour.image}
            alt={flavour.name}
            className="w-full h-36 object-cover rounded-lg"
        />

        <div className="mt-4">
          <Badge>{flavour.category}</Badge>

          <h3 className="font-bold mt-2">
            {flavour.name}
          </h3>

          <p className="text-sm">
            {flavour.description}
          </p>

          <p className="font-semibold mt-2">
            ₹{flavour.price}
          </p>

          <p>⭐ {flavour.rating}</p>

          <Button
            className="w-full mt-3"
            onClick={() => addToCart(flavour)}
          >
            Add To Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}