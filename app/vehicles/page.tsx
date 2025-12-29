"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { VehicleCard } from "@/components/vehicle-card"
import { VehicleFilters } from "@/components/vehicle-filters"
import { Input } from "@/components/ui/input"
import { Search, Sparkles } from "lucide-react"

const vehicles = [
  {
    id: "tesla-model-3",
    name: "Model 3",
    brand: "Tesla",
    year: 2024,
    type: "Electric" as const,
    specs: {
      power: "450 hp",
      range: "358 mi",
      acceleration: "3.1s 0-60",
    },
    image: "/vehicle-tesla-model-3.jpg",
  },
  {
    id: "toyota-prius",
    name: "Prius",
    brand: "Toyota",
    year: 2023,
    type: "Hybrid" as const,
    specs: {
      power: "196 hp",
      range: "644 mi",
      acceleration: "7.2s 0-60",
    },
    image: "/vehicle-toyota-prius.jpg",
  },
  {
    id: "bmw-i8",
    name: "i8",
    brand: "BMW",
    year: 2023,
    type: "Plug-in Hybrid" as const,
    specs: {
      power: "369 hp",
      range: "330 mi",
      acceleration: "4.4s 0-60",
    },
    image: "/vehicle-bmw-i8.jpg",
  },
  {
    id: "ford-mustang-mach-e",
    name: "Mustang Mach-E",
    brand: "Ford",
    year: 2024,
    type: "Electric" as const,
    specs: {
      power: "480 hp",
      range: "312 mi",
      acceleration: "3.5s 0-60",
    },
    image: "/vehicle-ford-mustang-mach-e.jpg",
  },
  {
    id: "audi-e-tron-gt",
    name: "e-tron GT",
    brand: "Audi",
    year: 2024,
    type: "Electric" as const,
    specs: {
      power: "522 hp",
      range: "238 mi",
      acceleration: "3.9s 0-60",
    },
    image: "/vehicle-audi-e-tron-gt.jpg",
  },
  {
    id: "toyota-rav4-prime",
    name: "RAV4 Prime",
    brand: "Toyota",
    year: 2023,
    type: "Plug-in Hybrid" as const,
    specs: {
      power: "302 hp",
      range: "600 mi",
      acceleration: "5.7s 0-60",
    },
    image: "/vehicle-toyota-rav4-prime.jpg",
  },
]

export default function VehiclesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedType, setSelectedType] = useState("all")

  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch =
      vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.brand.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesBrand = selectedBrand === "all" || vehicle.brand.toLowerCase() === selectedBrand.toLowerCase()
    const matchesYear = selectedYear === "all" || vehicle.year.toString() === selectedYear
    const matchesType = selectedType === "all" || vehicle.type === selectedType

    return matchesSearch && matchesBrand && matchesYear && matchesType
  })

  const resetFilters = () => {
    setSelectedBrand("all")
    setSelectedYear("all")
    setSelectedType("all")
    setSearchQuery("")
  }

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />

      <main className="ml-64 pt-16">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-3">Vehicle Knowledge Base</h1>
            <p className="text-lg text-muted-foreground">
              Explore detailed specifications and technical data for modern vehicles
            </p>
          </div>

          {/* AI Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search vehicles with AI autocomplete..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-12 h-14 text-base"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <VehicleFilters
              selectedBrand={selectedBrand}
              selectedYear={selectedYear}
              selectedType={selectedType}
              onBrandChange={setSelectedBrand}
              onYearChange={setSelectedYear}
              onTypeChange={setSelectedType}
              onReset={resetFilters}
            />
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredVehicles.length} {filteredVehicles.length === 1 ? "vehicle" : "vehicles"}
            </p>
          </div>

          {/* Vehicles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} {...vehicle} />
            ))}
          </div>

          {/* Empty State */}
          {filteredVehicles.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No vehicles found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or search query</p>
              <button onClick={resetFilters} className="text-primary hover:underline font-medium">
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
