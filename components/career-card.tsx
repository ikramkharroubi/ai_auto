import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface CareerCardProps {
  title: string
  description: string
  icon: LucideIcon
  count?: number
  personImage?: string
}

export function CareerCard({ title, description, icon: Icon, count = 0, personImage }: CareerCardProps) {
  return (
    <Card className="border border-border/50 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer overflow-hidden">
      <CardContent className="p-0">
        {/* Image Section with Background */}
        <div className="relative h-28 bg-gradient-to-br from-blue-50 via-blue-100 to-white overflow-hidden">
          {/* Background Automotive Image */}
          {personImage && (
            <img 
              src={personImage} 
              alt={title}
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
          )}
          {/* Background Icon - White icon in background */}
          <div className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center z-10">
            <Icon className="h-5 w-5 text-white" />
          </div>
        </div>
        
        {/* Content Section */}
        <div className="p-2.5">
          <h3 className="font-semibold text-xs mb-1 line-clamp-1">{title}</h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-1 leading-relaxed">{description}</p>
          <span className="text-xs font-medium text-muted-foreground">{count}</span>
        </div>
      </CardContent>
    </Card>
  )
}

