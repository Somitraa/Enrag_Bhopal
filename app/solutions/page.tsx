import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Factory, Home, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function SolutionsPage() {
  const solutions = [
    {
      title: "Government Solutions",
      icon: Shield,
      description: "Comprehensive power infrastructure for government bodies and defense organizations",
      features: [
        "GeM Portal Procurement",
        "Compliance & Certification",
        "Large-scale Deployment",
        "Dedicated Support",
        "Customized Solutions",
      ],
      clients: ["Indian Railways", "ITBP", "Indian Air Force"],
    },
    {
      title: "Industrial Solutions",
      icon: Factory,
      description: "Reliable power backup and energy management for manufacturing and industries",
      features: [
        "High-capacity UPS Systems",
        "Industrial Lighting",
        "Power Distribution",
        "Energy Monitoring",
        "24/7 Technical Support",
      ],
      clients: ["Manufacturing Units", "Warehouses", "Data Centers"],
    },
    {
      title: "Commercial Solutions",
      icon: Building2,
      description: "Energy-efficient solutions for offices, retail, and commercial establishments",
      features: [
        "Smart EV Charging Stations",
        "Energy Storage Systems",
        "LED Lighting Upgrades",
        "Power Quality Solutions",
        "ROI Analysis & Planning",
      ],
      clients: ["Corporate Offices", "Shopping Malls", "Hotels"],
    },
    {
      title: "Residential Solutions",
      icon: Home,
      description: "Home power backup, solar integration, and smart energy management",
      features: [
        "Solar Rooftop Systems",
        "Home Inverters & Batteries",
        "Smart Home Integration",
        "Grid-tie Solutions",
        "Installation & Maintenance",
      ],
      clients: ["Apartments", "Independent Homes", "Societies"],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold lg:text-5xl text-balance">Tailored Solutions for Every Sector</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              From government infrastructure to residential homes, we provide end-to-end power and energy solutions
              designed for your specific needs
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {solutions.map((solution, idx) => (
              <Card key={idx} className="overflow-hidden">
                <CardHeader className="bg-muted/50">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <solution.icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-2xl">{solution.title}</CardTitle>
                  <p className="text-muted-foreground">{solution.description}</p>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="mb-6">
                    <h4 className="mb-3 font-semibold">Key Features:</h4>
                    <ul className="space-y-2">
                      {solution.features.map((feature, featureIdx) => (
                        <li key={featureIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-3 font-semibold">Ideal For:</h4>
                    <div className="flex flex-wrap gap-2">
                      {solution.clients.map((client, clientIdx) => (
                        <span key={clientIdx} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                          {client}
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

      {/* Process */}
      <section className="border-y border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Our Solution Delivery Process</h2>
            <p className="text-muted-foreground text-pretty">From consultation to after-sales support</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your requirements and conducting site assessment",
              },
              {
                step: "02",
                title: "Design & Planning",
                description: "Custom solution design with detailed specifications and costing",
              },
              {
                step: "03",
                title: "Installation",
                description: "Professional installation by certified technicians",
              },
              {
                step: "04",
                title: "Support",
                description: "Ongoing maintenance and 24/7 technical support",
              },
            ].map((process, idx) => (
              <div key={idx} className="relative">
                <div className="mb-4 text-4xl font-bold text-primary/20">{process.step}</div>
                <h3 className="mb-2 text-xl font-semibold">{process.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{process.description}</p>
                {idx < 3 && (
                  <div className="absolute right-0 top-8 hidden lg:block">
                    <ArrowRight className="h-6 w-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-3xl font-bold text-balance">Need a Custom Solution?</h2>
            <p className="mb-8 text-lg text-muted-foreground text-pretty">
              Our team of experts is ready to design the perfect power solution for your specific requirements
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Contact Our Solutions Team <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
