import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-primary via-primary/90 to-accent overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white space-y-8 z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
              UNVEIL THE BEAUTY OF YOUR CAR
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-xl text-pretty">
              Experience premium automotive detailing services that bring out the true elegance of your vehicle.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full text-lg px-8 group">
              <Link href="#about" className="flex items-center gap-2">
                Know More
                <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </Button>
          </div>

          {/* Hero Image */}
          <div className="relative h-[400px] lg:h-[600px] z-10">
            <Image
              src="/luxury-blue-suv-car-studio-lighting-front-angle.jpg"
              alt="Luxury blue SUV showcasing premium car detailing"
              fill
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>

      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent pointer-events-none" />
    </section>
  )
}
