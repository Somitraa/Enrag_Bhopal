import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, ExternalLink } from "lucide-react"
import Image from "next/image"

export default function ProductsPage() {
  const products = [
    {
      category: "EV Chargers",
      items: [
        {
          name: "AC EV Charger 7.4kW",
          description: "Smart charging solution for residential and commercial use",
          features: ["RFID Access", "Mobile App", "Energy Monitoring"],
          image: "/modern-electric-vehicle-charger.jpg",
        },
        {
          name: "DC Fast Charger 60kW",
          description: "High-speed charging for public infrastructure",
          features: ["CCS & CHAdeMO", "Payment Integration", "Remote Management"],
          image: "/fast-electric-charging-station.jpg",
        },
      ],
    },
    {
      category: "UPS Systems",
      items: [
        {
          name: "Online UPS 10kVA",
          description: "Uninterrupted power supply for critical operations",
          features: ["Pure Sine Wave", "Hot Swappable", "LCD Display"],
          image: "/industrial-ups-system.jpg",
        },
        {
          name: "Modular UPS 100kVA",
          description: "Scalable power protection for data centers",
          features: ["N+1 Redundancy", "High Efficiency", "Remote Monitoring"],
          image: "/large-ups-power-system.jpg",
        },
      ],
    },
    {
      category: "Lighting Solutions",
      items: [
        {
          name: "LED Street Light 150W",
          description: "Energy-efficient outdoor lighting",
          features: ["IP66 Rated", "50,000hrs Lifespan", "Smart Controls"],
          image: "/led-street-light.jpg",
        },
        {
          name: "Industrial LED High Bay",
          description: "High-power lighting for warehouses and factories",
          features: ["150W-200W", "120° Beam Angle", "Dimmable"],
          image: "/industrial-led-lighting.jpg",
        },
      ],
    },
    {
      category: "Inverters",
      items: [
        {
          name: "Solar Inverter 5kW",
          description: "Grid-tied solar power conversion",
          features: ["MPPT Technology", "WiFi Monitoring", "20 Year Warranty"],
          image: "/solar-power-inverter.jpg",
        },
        {
          name: "Home Inverter 1.5kVA",
          description: "Reliable backup power for homes",
          features: ["Pure Sine Wave", "Fast Charging", "Overload Protection"],
          image: "/home-power-inverter.jpg",
        },
      ],
    },
    {
      category: "Batteries",
      items: [
        {
          name: "Tubular Battery 150Ah",
          description: "Long-lasting power backup solution",
          features: ["Deep Discharge", "5 Year Warranty", "Low Maintenance"],
          image: "/tubular-battery.jpg",
        },
        {
          name: "Lithium-ion Battery 200Ah",
          description: "Advanced battery technology for solar systems",
          features: ["10 Year Life", "Fast Charging", "BMS Protected"],
          image: "/lithium-ion-battery-pack.jpg",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold lg:text-5xl text-balance">Our Products</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Comprehensive range of EV chargers, UPS systems, lighting solutions, inverters, and batteries for
              government, commercial, and residential applications
            </p>
          </div>
        </div>
      </section>

      {/* Products by Category */}
      {products.map((category, idx) => (
        <section
          key={idx}
          className={idx % 2 === 0 ? "py-16 lg:py-24" : "border-y border-border/40 bg-muted/30 py-16 lg:py-24"}
        >
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mb-12">
              <Badge className="mb-4">{category.category}</Badge>
              <h2 className="text-3xl font-bold">{category.category}</h2>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {category.items.map((product, productIdx) => (
                <Card key={productIdx} className="overflow-hidden">
                  <div className="relative h-64 w-full overflow-hidden bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{product.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="text-sm font-semibold">Key Features:</div>
                      <ul className="space-y-1">
                        {product.features.map((feature, featureIdx) => (
                          <li key={featureIdx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button className="flex-1" variant="default">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Buy on GeM
                    </Button>
                    <Button variant="outline" size="icon">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Purchase Options */}
      <section className="border-t border-border/40 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-3xl font-bold text-balance">Multiple Purchase Options</h2>
            <p className="mb-8 text-muted-foreground text-pretty">
              Buy our products through government procurement portals or popular e-commerce platforms
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg">
                <a href="https://gem.gov.in" target="_blank" rel="noopener noreferrer">
                  Buy on GeM Portal
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="https://amazon.in" target="_blank" rel="noopener noreferrer">
                  Shop on Amazon
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="https://flipkart.com" target="_blank" rel="noopener noreferrer">
                  Shop on Flipkart
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
