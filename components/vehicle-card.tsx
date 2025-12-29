import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Battery, Zap, Gauge, Calendar } from "lucide-react"

interface VehicleCardProps {
  id: string
  name: string
  brand: string
  year: number
  type: "Electric" | "Hybrid" | "Plug-in Hybrid" | "Diesel" | "Gasoline"
  specs: {
    power: string
    range?: string
    acceleration: string
  }
  image: string
}

export function VehicleCard({ id, name, brand, year, type, specs, image }: VehicleCardProps) {
  const typeColors = {
    Electric: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
    Hybrid: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
    "Plug-in Hybrid": "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/20",
    Diesel: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20",
    Gasoline: "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20",
  }

  return (
    <Link href={`/vehicles/${id}`}>
      <Card className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 h-full">
        <div className="aspect-[16/10] relative overflow-hidden bg-muted">
          <img
            src={image || "/placeholder.svg"}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge variant="outline" className={typeColors[type]}>
              {type}
            </Badge>
          </div>
        </div>
        <CardContent className="p-5">
          <div className="mb-3">
            <p className="text-sm text-muted-foreground mb-1">{brand}</p>
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{name}</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{year}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{specs.power}</span>
            </div>
            {specs.range && (
              <div className="flex items-center gap-2">
                <Battery className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{specs.range}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{specs.acceleration}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
