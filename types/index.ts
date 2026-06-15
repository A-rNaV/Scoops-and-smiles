export interface Flavour {
  id: number
  name: string
  image: string
  description: string
  price: number
  rating: number
  category: "Classic" | "Premium" | "Seasonal"
}

export interface CartItemType extends Flavour {
  quantity: number
}