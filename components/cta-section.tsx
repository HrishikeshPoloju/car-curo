import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-accent">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Reach out to us</h2>
            <p className="text-xl text-white/90 text-pretty">
              We are here for you. Our team is ready to hear from you and provide the premium care your vehicle
              deserves.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8 text-lg">
              <Link href="#contact" className="flex items-center gap-2">
                <Mail size={20} />
                Contact Us
              </Link>
            </Button>
          </div>

          {/* Customer Support Image */}
          <div className="relative h-[300px] lg:h-[400px] flex justify-center items-center">
            <div className="relative w-[280px] h-[280px] lg:w-[350px] lg:h-[350px] rounded-full overflow-hidden shadow-2xl">
              <Image
                src="/professional-customer-support-representative-heads.jpg"
                alt="Customer support representative"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
