"use client"

import { useState, useEffect, useRef } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { SimulationCard } from "@/components/simulation-card"
import { CategoryFilter } from "@/components/category-filter"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Search, ChevronDown, Filter } from "lucide-react"
import { PenLine as Engine, Cog, Cpu, Radar, Battery, Gauge } from "lucide-react"

const simulations = [
  {
    id: "engine-3d",
    title: "Engine 3D",
    description:
      "Interactive 3D model of internal combustion engines with animated pistons, valves, and combustion cycles",
    icon: Engine,
    available: true,
    category: "Powertrain",
    image: "/simulation-engine-3d-cutaway.jpg",
    modelPath: "/3d/v8_hot_rod_engine.glb",
  },
  {
    id: "transmission",
    title: "Transmission System",
    description: "Explore manual, automatic, CVT, and dual-clutch transmission systems with gear ratio visualization",
    icon: Cog,
    available: true,
    category: "Powertrain",
    image: "/simulation-transmission-gears.jpg",
    modelPath: "/3d/f6_boxer_engine.glb",
  },
  {
    id: "ecu-explorer",
    title: "ECU Explorer",
    description: "Dive into Electronic Control Unit architecture, calibration maps, and real-time diagnostics",
    icon: Cpu,
    available: true,
    category: "Electronics",
    image: "/simulation-ecu-diagnostics.jpg",
    modelPath: "/3d/tag-_porsche_tte_po1__www.vecarz.com.glb",
  },
  {
    id: "adas-sensors",
    title: "ADAS Sensors",
    description: "Simulate radar, lidar, camera, and ultrasonic sensors for advanced driver assistance systems",
    icon: Radar,
    available: true,
    category: "ADAS",
    image: "/simulation-adas-sensor-fusion.jpg",
    modelPath: "/3d/steering_wheel_classic.glb",
  },
  {
    id: "battery-management",
    title: "Battery Management",
    description: "Analyze battery cell behavior, thermal management, and state of charge estimation",
    icon: Battery,
    available: true,
    category: "Electric",
    image: "/simulation-battery-cells.jpg",
    modelPath: "/3d/racing_car_seat.glb",
  },
  {
    id: "vehicle-dynamics",
    title: "Vehicle Dynamics",
    description: "Simulate suspension systems, steering geometry, and vehicle handling characteristics",
    icon: Gauge,
    available: true,
    category: "Chassis",
    image: "/simulation-vehicle-dynamics.jpg",
    modelPath: "/3d/chevy_impala_tyre.glb",
  },
]

export default function SimulationsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const filterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setShowFilters(false)
      }
    }

    if (showFilters) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showFilters])

  const filteredSimulations = simulations.filter((simulation) => {
    const matchesCategory = selectedCategory === "All" || simulation.category === selectedCategory
    const matchesSearch =
      simulation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      simulation.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })
  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />

      <main className="ml-64 pt-28 bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Interactive Learning
            </div>
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text">
              Simulation Hub
            </h1>
            <p className="text-lg text-muted-foreground">
              Immersive 3D simulations and interactive models for hands-on automotive engineering
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-5">
              <div className="text-3xl font-bold text-primary mb-1">
                {simulations.length}
              </div>
              <div className="text-sm text-muted-foreground">Total Simulations</div>
            </div>
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-5">
              <div className="text-3xl font-bold text-accent mb-1">24</div>
              <div className="text-sm text-muted-foreground">Hours Simulated</div>
            </div>
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-5">
              <div className="text-3xl font-bold text-chart-2 mb-1">156</div>
              <div className="text-sm text-muted-foreground">Experiments Completed</div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search simulations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-[5px]"
                />
              </div>
              <div className="flex items-center gap-2 relative" ref={filterRef}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="rounded-[5px] text-xs px-3 py-1.5 h-auto"
                >
                  <Filter className="h-3.5 w-3.5 mr-1.5" />
                  Filter & Sort
                  <ChevronDown className={`h-3.5 w-3.5 ml-1.5 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </Button>
                
                {/* Filter Menu Card */}
                {showFilters && (
                  <Card className="absolute top-full right-0 mt-2 w-56 z-50 bg-white shadow-lg border border-border rounded-[5px]">
                    <CardContent className="p-3 space-y-3">
                      <div>
                        <label className="text-xs font-semibold mb-1.5 block text-muted-foreground">Category</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-border rounded-[5px] bg-background">
                          <option>All Categories</option>
                          <option>Powertrain</option>
                          <option>Electronics</option>
                          <option>ADAS</option>
                          <option>Electric</option>
                          <option>Chassis</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold mb-1.5 block text-muted-foreground">Sort By</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-border rounded-[5px] bg-background">
                          <option>Most Popular</option>
                          <option>Recently Added</option>
                          <option>Alphabetical</option>
                        </select>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
            
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
            </div>
          </div>

          {/* Simulations Grid */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">
                {selectedCategory === "All" ? "All Simulations" : selectedCategory}
              </h2>
              <span className="text-sm text-muted-foreground">
                {filteredSimulations.length} {filteredSimulations.length === 1 ? "simulation" : "simulations"}
              </span>
            </div>
            {filteredSimulations.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSimulations.map((simulation) => (
                <SimulationCard key={simulation.id} {...simulation} />
              ))}
            </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No simulations found matching your criteria.</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("All")
                  }}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
          </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
