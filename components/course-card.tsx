import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, BookOpen } from "lucide-react"

interface CourseCardProps {
  id: string
  title: string
  category: string
  description: string
  progress?: number
  duration: string
  lessons: number
  level: "Beginner" | "Intermediate" | "Advanced"
  image: string
}

export function CourseCard({
  id,
  title,
  category,
  description,
  progress,
  duration,
  lessons,
  level,
  image,
}: CourseCardProps) {
  const levelColors = {
    Beginner: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
    Intermediate: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
    Advanced: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20",
  }

  return (
    <Link href={`/courses/${id}`}>
      <Card 
        className="group overflow-hidden border border-border/50 hover:border-border/80 hover:-translate-y-2 hover:shadow-lg hover:shadow-gray-400/25 transition-all duration-500 ease-in-out h-full bg-white"
        style={{ paddingTop: 0, position: 'relative' }}
      >
        <div className="aspect-[16/10] relative overflow-hidden bg-muted">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
          />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-gray-200 text-gray-700 border-0 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm">
              {category}
            </Badge>
          </div>
        </div>
        <CardContent className="p-2.5">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Badge variant="outline" className={`${levelColors[level]} text-xs px-1.5 py-0.5`}>
              {level}
            </Badge>
          </div>

          <h3 className="font-semibold text-sm mb-1 line-clamp-2 leading-tight">
            {title}
          </h3>
          <p className="text-xs text-muted-foreground mb-1.5 line-clamp-2 leading-snug">{description}</p>

          <div className="flex items-center gap-2.5 text-xs text-muted-foreground mb-1.5">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {duration}
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="h-3 w-3" />
              {lessons} lessons
            </div>
          </div>

          {progress !== undefined && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-muted-foreground">Progress</span>
                <span className="text-xs font-semibold text-primary">{progress}%</span>
              </div>
              <Progress value={progress} className="h-1" />
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
