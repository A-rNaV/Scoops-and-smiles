import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import Footer from "@/components/Footer"
import FlavourCard from "@/components/FlavourCard"
import { flavours } from "@/data/flavours"
import ReviewCard from "@/components/ReviewCard"

export default function Home() {
  return (
    <>
      <Navbar />

      <HeroSection />

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold olive mb-6">
          Featured Flavours
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {flavours.slice(0, 4).map(flavour => (
            <FlavourCard
              key={flavour.id}
              flavour={flavour}
            />
          ))}
        </div>
      </section>

      <section className="container mx-auto py-16">
        <h2 className="text-3xl font-bold olive text-center">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="p-6 rounded-xl bg-white">
            Fresh Ingredients
          </div>

          <div className="p-6 rounded-xl bg-white">
            Premium Quality
          </div>

          <div className="p-6 rounded-xl bg-white">
            Fast Service
          </div>
        </div>
      </section>

      <section className="container mx-auto py-16">
        <h2 className="text-3xl font-bold olive text-center">
          Customer Reviews
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <ReviewCard />
          <ReviewCard />
          <ReviewCard />
        </div>
      </section>

      <Footer />
    </>
  )
}