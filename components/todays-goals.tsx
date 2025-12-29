"use client"

import { Star } from "lucide-react"

interface Goal {
  id: string
  text: string
  progress?: string
  completed: boolean
}

interface TodaysGoalsProps {
  goals: Goal[]
}

export function TodaysGoals({ goals }: TodaysGoalsProps) {
  return (
    <div>
      <h2 className="text-sm font-semibold mb-3">Today's goals</h2>
      <div className="space-y-2">
        {goals.map((goal) => (
          <div key={goal.id} className="flex items-center gap-2">
            <Star className="h-5 w-5 text-muted-foreground stroke-2 fill-none" />
            <span className="text-xs text-foreground">
              {goal.text}
              {goal.progress && <span className="text-muted-foreground"> · {goal.progress}</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

