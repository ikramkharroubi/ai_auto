"use client"

import { Button } from "@/components/ui/button"

const categories = ["All", "Powertrain", "Electronics", "ADAS", "Electric", "Chassis"]

interface CategoryFilterProps {
  selected: string
  onSelect: (category: string) => void
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selected === category ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(category)}
          className="rounded-[5px] text-xs px-3 py-1.5 h-auto"
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
