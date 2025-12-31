import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { ChevronRight, type LucideIcon } from "lucide-react"
import Link from "next/link"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <CardHeader>
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
          <Icon className="text-primary" size={28} />
        </div>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed text-pretty">{description}</p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost" asChild className="group/button px-0">
          <Link href="#contact" className="flex items-center gap-2">
            Know More
            <ChevronRight className="group-hover/button:translate-x-1 transition-transform" size={18} />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
