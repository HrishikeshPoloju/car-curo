import { ServiceCard } from "@/components/service-card"
import { Sparkles, Shield, Droplets, Film, Sun, Package } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Sparkles,
      title: "Car Detailing",
      description: "Comprehensive interior and exterior detailing to restore your car's showroom shine.",
    },
    {
      icon: Droplets,
      title: "Polymer Coating",
      description: "Advanced polymer protection that provides long-lasting gloss and protection against contaminants.",
    },
    {
      icon: Shield,
      title: "Ceramic Coating",
      description: "Premium ceramic coating for ultimate paint protection and hydrophobic properties.",
    },
    {
      icon: Film,
      title: "Paint Protection Film (PPF)",
      description: "Invisible protection film that shields your car's paint from scratches and stone chips.",
    },
    {
      icon: Sun,
      title: "Sun Control Filming",
      description: "High-quality window tinting that reduces heat and UV rays while enhancing privacy.",
    },
    {
      icon: Package,
      title: "Accessories",
      description: "Premium automotive accessories to enhance both style and functionality of your vehicle.",
    },
  ]

  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Our Premium Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover our comprehensive range of automotive detailing and protection services designed to keep your
            vehicle in pristine condition.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
