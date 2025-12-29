"use client"

import { useState } from "react"
import { Pencil } from "lucide-react"

interface WeeklyActivityProps {
  commitment?: string
  itemsCompleted?: number
  minutesLearned?: number
}

export function WeeklyActivity({ 
  commitment = "I commit to 2 days of learning each week",
  itemsCompleted = 0,
  minutesLearned = 19
}: WeeklyActivityProps) {
  const [selectedDays, setSelectedDays] = useState<string[]>(["Su"])
  const [isEditing, setIsEditing] = useState(false)
  const [commitmentText, setCommitmentText] = useState(commitment)

  const days = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]

  const toggleDay = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
    )
  }

  return (
    <div>
      <h2 className="text-sm font-semibold mb-2">Weekly activity</h2>
      
      <div className="flex items-center gap-2 mb-2">
        {isEditing ? (
          <input
            type="text"
            value={commitmentText}
            onChange={(e) => setCommitmentText(e.target.value)}
            onBlur={() => setIsEditing(false)}
            className="flex-1 text-xs px-2 py-1 border border-border rounded-md bg-background"
            autoFocus
          />
        ) : (
          <>
            <p className="text-xs text-muted-foreground flex-1">{commitmentText}</p>
            <button
              onClick={() => setIsEditing(true)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Pencil className="h-3 w-3" />
            </button>
          </>
        )}
      </div>

      <div className="flex gap-1.5 mb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => toggleDay(day)}
            className={`h-7 px-2 rounded text-xs font-medium transition-colors ${
              selectedDays.includes(day)
                ? 'bg-primary text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        {itemsCompleted} items completed · {minutesLearned} minutes learned
      </p>
    </div>
  )
}

