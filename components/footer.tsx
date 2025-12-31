import Link from "next/link"
import { Mail, Phone, Clock, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">CarCuro</h3>
            <p className="text-white/80 leading-relaxed text-pretty">
              Premium automotive detailing services dedicated to perfecting the art of vehicle care and protection.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <Link
                href="mailto:info@carcuro.in"
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
              >
                <Mail size={18} />
                <span>info@carcuro.in</span>
              </Link>
              <Link
                href="tel:+918600004006"
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
              >
                <Phone size={18} />
                <span>+91 86000 04006</span>
              </Link>
              <div className="flex items-start gap-3 text-white/80">
                <Clock size={18} className="mt-1" />
                <div>
                  <p>Mon–Sat: 10am–6pm</p>
                  <p>Sun: 10am–4pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link href="#about" className="text-white/80 hover:text-white transition-colors">
                About
              </Link>
              <Link href="#services" className="text-white/80 hover:text-white transition-colors">
                Services
              </Link>
              <Link href="#contact" className="text-white/80 hover:text-white transition-colors">
                Contact
              </Link>
              <Link href="#" className="text-white/80 hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <Link href="#" className="text-white/80 hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </nav>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Follow Us</h4>
            <div className="flex gap-4">
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </Link>
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          <p>&copy; {new Date().getFullYear()} CarCuro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
