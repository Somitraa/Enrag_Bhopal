import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function PartnersPage() {
  const partners = [
    {
      name: "HPL",
      description: "Leading manufacturer of power distribution and wiring accessories",
      products: ["Switches", "MCBs", "Distribution Boards"],
      image: "/hpl-logo.jpg",
    },
    {
      name: "Microtek",
      description: "India's leading UPS and inverter manufacturer",
      products: ["UPS Systems", "Inverters", "Solar Solutions"],
      image: "/microtek-logo.jpg",
    },
    {
      name: "Orient Electric",
      description: "Trusted name in electrical appliances and lighting",
      products: ["LED Lights", "Fans", "Home Appliances"],
      image: "/orient-electric-logo.jpg",
    },
    {
      name: "Okaya",
      description: "Premium batteries and power backup solutions",
      products: ["Batteries", "Inverters", "UPS"],
      image: "/okaya-logo.jpg",
    },
    {
      name: "EY (Exide)",
      description: "World-class energy storage solutions",
      products: ["Automotive Batteries", "Industrial Batteries", "Solar Batteries"],
      image: "/exide-logo.jpg",
    },
    {
      name: "BPE",
      description: "Innovative power electronics and energy solutions",
      products: ["Power Inverters", "Solar Charge Controllers", "Battery Management"],
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold lg:text-5xl text-balance">Our Partner Brands</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Authorized distributor for India's most trusted power and energy brands, bringing you quality products
              backed by comprehensive support
            </p>
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner, idx) => (
              <Card key={idx} className="overflow-hidden transition-all hover:shadow-lg">
                <div className="relative h-48 w-full bg-muted/50">
                  <Image
                    src={partner.image || "/placeholder.svg"}
                    alt={`${partner.name} logo`}
                    fill
                    className="object-contain p-8"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="mb-3 text-xl font-bold">{partner.name}</h3>
                  <p className="mb-4 text-sm text-muted-foreground leading-relaxed">{partner.description}</p>
                  <div>
                    <div className="mb-2 text-sm font-semibold">Products:</div>
                    <div className="flex flex-wrap gap-2">
                      {partner.products.map((product, productIdx) => (
                        <span
                          key={productIdx}
                          className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Why Buy Through ENRAG</h2>
            <p className="text-muted-foreground text-pretty">
              Your trusted partner for authentic products and comprehensive support
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Authorized Dealer",
                description: "Official partnership ensures genuine products and valid warranties",
              },
              {
                title: "Expert Consultation",
                description: "Technical team helps you choose the right products for your needs",
              },
              {
                title: "Competitive Pricing",
                description: "Best prices with bulk order discounts for government and commercial clients",
              },
              {
                title: "After-Sales Support",
                description: "Installation, maintenance, and warranty services across India",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="mb-2 font-semibold">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Inquiry */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-8 text-center shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">Interested in Partnership?</h2>
            <p className="mb-6 text-muted-foreground">
              We're always looking to expand our network of quality brands. Contact us to discuss partnership
              opportunities.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>Email: partnerships@enrag.in</p>
              <p>Phone: +91-11-XXXX-XXXX</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
