import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="py-24 text-center">
      <h1 className="text-5xl font-bold olive">
        Happiness In Every Scoop
      </h1>

      <p className="mt-4 text-lg">
        Freshly crafted ice creams made with
        premium ingredients.
      </p>

      <Button asChild className="mt-8">
        <Link href="/flavours">
          Explore Flavours
        </Link>
      </Button>
    </section>
  )
}