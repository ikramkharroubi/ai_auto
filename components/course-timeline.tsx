"use client"

import { Calendar, MapPin, Clock } from "lucide-react"
import Link from "next/link"

interface Deadline {
  id: string
  title: string
  dueIn: string
  type: string
  href?: string
}

interface CourseTimelineProps {
  startDate?: string
  endDate?: string
  deadlines?: Deadline[]
}

export function CourseTimeline({
  startDate = "January 6, 2025",
  endDate = "January 27, 2025",
  deadlines = [
    {
      id: "1",
      title: "Practice quiz: Multiple linear regression",
      dueIn: "Due in 11 days",
      type: "Graded Assignment",
    },
    {
      id: "2",
      title: "Practice quiz: Gradient descent in practice",
      dueIn: "Due in 11 days",
      type: "Graded Assignment",
    },
  ],
}: CourseTimelineProps) {
  return (
    <div className="bg-white rounded-lg border border-border/50 shadow-sm p-4">
      <h3 className="text-sm font-semibold mb-4">Course timeline</h3>
      
      <div className="relative pl-6">
        {/* Dashed vertical line */}
        <div className="absolute left-2 top-0 bottom-0 w-0.5 border-l-2 border-dashed border-muted-foreground/30"></div>
        
        {/* Start Date */}
        <div className="relative mb-6">
          <div className="absolute -left-6 top-0.5">
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="text-xs text-muted-foreground">
            Start date: <span className="text-foreground">{startDate}</span>
          </p>
        </div>

        {/* Deadlines Section */}
        <div className="mb-6">
          <h4 className="text-xs font-medium text-muted-foreground mb-3">Your next two deadlines</h4>
          
          <div className="space-y-4">
            {deadlines.map((deadline, index) => (
              <div key={deadline.id} className="relative">
                <div className="absolute -left-6 top-1">
                  <div className="h-2 w-2 rounded-full bg-muted-foreground/30 border-2 border-background"></div>
                </div>
                <div>
                  {deadline.href ? (
                    <Link href={deadline.href} className="text-xs text-blue-600 hover:text-blue-700 hover:underline mb-1 block">
                      {deadline.title}
                    </Link>
                  ) : (
                    <p className="text-xs text-blue-600 mb-1">{deadline.title}</p>
                  )}
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                      {deadline.dueIn}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{deadline.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* End Date */}
        <div className="relative">
          <div className="absolute -left-6 top-0.5">
            <Clock className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="text-xs text-muted-foreground">
            Estimated end date: <span className="text-foreground">{endDate}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

