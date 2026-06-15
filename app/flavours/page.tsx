"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FlavourCard from "@/components/FlavourCard"
import { flavours } from "@/data/flavours"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function FlavoursPage() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")

  const filtered = flavours.filter(
    item =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (category === "All" ||
        item.category === category)
  )

  return (
    <>
      <Navbar />

      <div className="container mx-auto px-4 py-10">
        <Input
          placeholder="Search flavours..."
          value={search}
          onChange={e =>
            setSearch(e.target.value)
          }
        />

        <div className="flex gap-3 mt-4">
          {[
            "All",
            "Classic",
            "Premium",
            "Seasonal"
          ].map(c => (
            <Button
              key={c}
              onClick={() => setCategory(c)}
            >
              {c}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {filtered.map(item => (
            <FlavourCard
              key={item.id}
              flavour={item}
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  )
}