import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function AboutSection() {
  const images = [
    {
      src: "/professional-car-detailing.png",
      alt: "Professional car wash detailing",
    },
    {
      src: "/ceramic-coating-application-on-car-paint.jpg",
      alt: "Ceramic coating application",
    },
    {
      src: "/paint-protection-film-installation-on-car.jpg",
      alt: "Paint protection film installation",
    },
    {
      src: "/luxury-car-interior-detailing.jpg",
      alt: "Luxury car interior detailing",
    },
  ]

  return (
    <section id="about" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative h-[200px] md:h-[280px] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
              </div>
            ))}
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
              Perfecting the Art of Vehicle Detailing
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              At CarCuro, we are more than just car enthusiasts; we are artisans dedicated to perfecting the art of
              vehicle detailing. Our passion lies in transforming your car into a masterpiece, ensuring every curve
              gleams and every surface shines.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              With years of expertise and a commitment to excellence, we provide premium services including ceramic
              coating, paint protection film, and comprehensive detailing solutions that protect and enhance your
              vehicle&apos;s beauty.
            </p>
            <Button asChild size="lg" className="rounded-full px-8 group">
              <Link href="#services" className="flex items-center gap-2">
                Know More
                <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
