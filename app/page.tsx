import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Award, Building2, CheckCircle2, Factory, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
  <div className="absolute -top-32 -left-32 h-96 w-96 animate-blob rounded-full bg-primary/20 blur-3xl" />
  <div className="absolute top-1/2 -right-32 h-96 w-96 animate-blob animation-delay-2000 rounded-full bg-accent/20 blur-3xl" />
  <div className="absolute -bottom-32 left-1/2 h-96 w-96 animate-blob animation-delay-4000 rounded-full bg-primary/10 blur-3xl" />
</div>

        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container relative mx-auto px-4 py-24 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Trusted by Government of India
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-balance lg:text-6xl">
              Powering India's Future with Reliable EV & Energy Solutions
            </h1>
            <p className="mb-8 text-lg text-muted-foreground text-pretty leading-relaxed">
              Premier manufacturer and distributor of EV Chargers, UPS Systems, Lighting Solutions, Inverters, and
              Batteries. Serving government bodies, institutions, and enterprises across India.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="gap-2">
                <Link href="/products">
                  View Products <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/government-projects">Government Solutions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="border-b border-border/40 bg-muted/30 py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Government Clients</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary">5</div>
              <div className="text-sm text-muted-foreground">Product Categories</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">
              Trusted by India's Premier Institutions
            </h2>
            <p className="text-muted-foreground text-pretty">
              Proudly serving government bodies and major organizations across the nation
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="group transition-all hover:shadow-lg">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Building2 className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Indian Railways</h3>
                <p className="text-sm text-muted-foreground">
                  Providing power solutions for India's largest railway network
                </p>
              </CardContent>
            </Card>

            <Card className="group transition-all hover:shadow-lg">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">ITBP</h3>
                <p className="text-sm text-muted-foreground">Reliable energy systems for Indo-Tibetan Border Police</p>
              </CardContent>
            </Card>

            <Card className="group transition-all hover:shadow-lg">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Zap className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Indian Air Force</h3>
                <p className="text-sm text-muted-foreground">Critical power infrastructure for defense operations</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/government-projects">
                View All Government Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="border-y border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Our Product Range</h2>
            <p className="text-muted-foreground text-pretty">Comprehensive energy and power solutions for every need</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { name: "EV Chargers", icon: Zap },
              { name: "UPS Systems", icon: Factory },
              { name: "Lighting Solutions", icon: Zap },
              { name: "Inverters", icon: Factory },
              { name: "Batteries", icon: Zap },
            ].map((product) => (
              <Card key={product.name} className="group cursor-pointer transition-all hover:shadow-lg">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <product.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-semibold">{product.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button asChild size="lg">
              <Link href="/products">
                Explore All Products <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Why Choose ENRAG</h2>
            <p className="text-muted-foreground text-pretty">
              Setting industry standards for quality, reliability, and service
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Government Approved",
                description: "Registered on GeM portal with full compliance for government procurement",
              },
              {
                title: "Quality Certified",
                description: "ISO certified manufacturing with rigorous quality control processes",
              },
              {
                title: "Pan-India Service",
                description: "Nationwide distribution network and after-sales support",
              },
              {
                title: "Trusted Partners",
                description: "Authorized dealer for HPL, Microtek, Orient, Okaya, and more",
              },
              {
                title: "Technical Expertise",
                description: "Expert team providing consultation and custom solutions",
              },
              {
                title: "Proven Track Record",
                description: "15+ years serving India's most critical infrastructure projects",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 bg-primary py-16 text-primary-foreground lg:py-24">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Ready to Power Your Project?</h2>
          <p className="mb-8 text-lg text-primary-foreground/90 text-pretty">
            Contact our team for custom solutions and government procurement inquiries
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10"
            >
              <a href="https://gem.gov.in" target="_blank" rel="noopener noreferrer">
                Buy on GeM Portal
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
