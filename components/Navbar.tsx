"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="header-green sticky top-0 z-50 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          href="/"
          className="text-xl font-bold olive"
        >
          Scoops & Smiles
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/">Home</Link>
          <Link href="/flavours">Flavours</Link>
          <Link href="/cart">Cart</Link>
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-[#9acd7a]">
          <div className="flex flex-col p-4 gap-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/flavours"
              onClick={() => setOpen(false)}
            >
              Flavours
            </Link>

            <Link
              href="/cart"
              onClick={() => setOpen(false)}
            >
              Cart
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}