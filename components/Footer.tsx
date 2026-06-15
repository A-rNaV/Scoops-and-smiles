export default function Footer() {
  return (
    <footer className="header-green py-6 mt-16">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <h2 className="font-bold olive text-lg">
          Scoops & Smiles
        </h2>

        <div className="flex gap-4 font-medium">
          <span>Instagram</span>
          <span>Twitter</span>
          <span>Facebook</span>
        </div>
      </div>
    </footer>
  )
}