import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, CheckCircle2, Building2, Award, FileText, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function GovernmentProjectsPage() {
  const majorClients = [
    {
      name: "Indian Railways",
      icon: Building2,
      description: "Power infrastructure solutions for India's largest railway network",
      projects: [
        "UPS systems for critical signaling equipment",
        "Backup power for control centers",
        "LED lighting for stations and platforms",
      ],
      year: "2012-Present",
    },
    {
      name: "Indo-Tibetan Border Police (ITBP)",
      icon: Shield,
      description: "Reliable energy systems for border security operations",
      projects: ["Solar power systems for remote posts", "High-capacity battery banks", "Emergency backup solutions"],
      year: "2015-Present",
    },
    {
      name: "Indian Air Force",
      icon: Award,
      description: "Critical power infrastructure for defense operations",
      projects: ["Mission-critical UPS systems", "Redundant power backup", "Specialized inverter solutions"],
      year: "2018-Present",
    },
  ]

  const otherClients = [
    "Ministry of Defence",
    "State Government Departments",
    "Public Sector Undertakings",
    "Central Government Offices",
    "Municipal Corporations",
    "Police Departments",
    "Educational Institutions",
    "Government Hospitals",
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4">Trusted by Government of India</Badge>
            <h1 className="mb-6 text-4xl font-bold lg:text-5xl text-balance">Government Projects & Clients</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Powering India's critical infrastructure with reliable, certified, and compliant energy solutions
            </p>
          </div>
        </div>
      </section>

      {/* Major Clients */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Our Major Government Clients</h2>
            <p className="text-muted-foreground text-pretty">Trusted by India's premier institutions</p>
          </div>

          <div className="space-y-8">
            {majorClients.map((client, idx) => (
              <Card key={idx} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-3">
                    <div className="bg-primary/5 p-8 lg:col-span-1">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <client.icon className="h-8 w-8" />
                      </div>
                      <h3 className="mb-2 text-2xl font-bold">{client.name}</h3>
                      <p className="mb-4 text-sm text-muted-foreground">{client.description}</p>
                      <Badge variant="secondary">{client.year}</Badge>
                    </div>
                    <div className="p-8 lg:col-span-2">
                      <h4 className="mb-4 font-semibold">Key Projects:</h4>
                      <ul className="space-y-3">
                        {client.projects.map((project, projectIdx) => (
                          <li key={projectIdx} className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-primary" />
                            <span className="text-muted-foreground">{project}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Other Clients */}
      <section className="border-y border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance">Other Government & Semi-Government Clients</h2>
            <p className="text-muted-foreground text-pretty">
              Serving over 50+ government departments and institutions across India
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherClients.map((client, idx) => (
                <Card key={idx}>
                  <CardContent className="flex items-center gap-3 p-4">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="font-medium">{client}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Government Bodies Choose Us */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Why Government Bodies Choose ENRAG</h2>
            <p className="text-muted-foreground text-pretty">Meeting the highest standards of compliance and quality</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FileText,
                title: "GeM Registered",
                description: "Fully registered and verified on Government e-Marketplace for seamless procurement",
              },
              {
                icon: Shield,
                title: "Compliant & Certified",
                description: "ISO certified with all necessary government compliance and quality certifications",
              },
              {
                icon: Award,
                title: "Proven Track Record",
                description: "15+ years of successful project delivery to critical government infrastructure",
              },
              {
                icon: CheckCircle2,
                title: "Quality Assurance",
                description: "Rigorous quality control processes ensuring reliability for critical applications",
              },
              {
                icon: Building2,
                title: "Large Scale Capability",
                description: "Infrastructure and expertise to handle large government contracts and deployments",
              },
              {
                icon: Shield,
                title: "After-Sales Support",
                description: "Pan-India service network for installation, maintenance, and technical support",
              },
            ].map((item, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-3xl font-bold text-balance">Government Procurement Inquiries</h2>
            <p className="mb-8 text-lg text-muted-foreground text-pretty">
              For tenders, quotations, and project discussions, contact our government relations team
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg">
                <Link href="/contact">
                  Contact Our Team <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="https://gem.gov.in" target="_blank" rel="noopener noreferrer">
                  View on GeM Portal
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
