"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface VehicleFiltersProps {
  selectedBrand: string
  selectedYear: string
  selectedType: string
  onBrandChange: (value: string) => void
  onYearChange: (value: string) => void
  onTypeChange: (value: string) => void
  onReset: () => void
}

export function VehicleFilters({
  selectedBrand,
  selectedYear,
  selectedType,
  onBrandChange,
  onYearChange,
  onTypeChange,
  onReset,
}: VehicleFiltersProps) {
  return (
    <div className="flex flex-wrap gap-4 items-end">
      <div className="flex-1 min-w-[200px]">
        <Label className="text-sm mb-2 block">Brand</Label>
        <Select value={selectedBrand} onValueChange={onBrandChange}>
          <SelectTrigger>
            <SelectValue placeholder="All Brands" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Brands</SelectItem>
            <SelectItem value="tesla">Tesla</SelectItem>
            <SelectItem value="toyota">Toyota</SelectItem>
            <SelectItem value="bmw">BMW</SelectItem>
            <SelectItem value="ford">Ford</SelectItem>
            <SelectItem value="audi">Audi</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 min-w-[200px]">
        <Label className="text-sm mb-2 block">Year</Label>
        <Select value={selectedYear} onValueChange={onYearChange}>
          <SelectTrigger>
            <SelectValue placeholder="All Years" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            <SelectItem value="2024">2024</SelectItem>
            <SelectItem value="2023">2023</SelectItem>
            <SelectItem value="2022">2022</SelectItem>
            <SelectItem value="2021">2021</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 min-w-[200px]">
        <Label className="text-sm mb-2 block">Powertrain Type</Label>
        <Select value={selectedType} onValueChange={onTypeChange}>
          <SelectTrigger>
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Electric">Electric</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
            <SelectItem value="Plug-in Hybrid">Plug-in Hybrid</SelectItem>
            <SelectItem value="Diesel">Diesel</SelectItem>
            <SelectItem value="Gasoline">Gasoline</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline" onClick={onReset}>
        Reset Filters
      </Button>
    </div>
  )
}
