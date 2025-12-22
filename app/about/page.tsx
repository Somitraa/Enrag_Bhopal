import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Target, Eye, Users } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold lg:text-5xl text-balance">About ENRAG</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Leading the way in EV and power solutions across India with over 15 years of excellence in manufacturing
              and distribution
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 text-3xl font-bold">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a vision to power India's growth, ENRAG has established itself as a premier manufacturer
                  and distributor of cutting-edge EV and power solutions. Our journey began over 15 years ago with a
                  commitment to quality, reliability, and innovation.
                </p>
                <p>
                  Today, we proudly serve some of India's most critical institutions, including the Indian Railways,
                  ITBP, and Indian Air Force, providing them with the energy infrastructure they need to operate
                  efficiently and effectively.
                </p>
                <p>
                  As an authorized partner for leading brands like HPL, Microtek, Orient, Okaya, EY, and BPE, we offer a
                  comprehensive range of products backed by expert consultation and pan-India service support.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Target className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">Our Mission</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      To empower India's infrastructure and defense sectors with world-class power solutions that ensure
                      reliability, efficiency, and sustainability.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Eye className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">Our Vision</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      To be India's most trusted partner in the EV and energy sector, driving the nation's transition to
                      sustainable and efficient power infrastructure.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold">Our Values</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Quality, reliability, compliance, customer-centricity, and innovation form the foundation of
                      everything we do at ENRAG.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-y border-border/40 bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Key Milestones</h2>
            <p className="text-muted-foreground text-pretty">Our journey of excellence and growth</p>
          </div>

          <div className="mx-auto max-w-3xl space-y-8">
            {[
              {
                year: "2008",
                title: "Company Founded",
                description: "ENRAG established with a focus on power solutions",
              },
              {
                year: "2012",
                title: "First Government Contract",
                description: "Awarded major contract with Indian Railways",
              },
              {
                year: "2016",
                title: "Partner Network Expansion",
                description: "Became authorized distributor for HPL, Microtek, and Orient",
              },
              {
                year: "2020",
                title: "EV Solutions Launch",
                description: "Entered the EV charging infrastructure market",
              },
              {
                year: "2023",
                title: "50+ Government Clients",
                description: "Milestone achievement in government sector partnerships",
              },
            ].map((milestone, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    {milestone.year.slice(-2)}
                  </div>
                </div>
                <div className="flex-1 pb-8">
                  <div className="mb-1 text-sm font-semibold text-primary">{milestone.year}</div>
                  <h3 className="mb-2 text-xl font-semibold">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl text-balance">Our Expertise</h2>
            <p className="text-muted-foreground text-pretty">Driven by a team of industry professionals</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Users className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-semibold">Technical Team</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Expert engineers providing consultation and custom solutions for complex projects
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-semibold">Quality Assurance</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Dedicated QA team ensuring ISO compliance and government standards
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Target className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-semibold">Service Network</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pan-India support team providing installation and maintenance services
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
