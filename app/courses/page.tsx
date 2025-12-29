"use client"

import { useState, useEffect, useRef } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { CourseCard } from "@/components/course-card"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { CategoryFilter } from "@/components/category-filter"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Search, ChevronDown, Filter } from "lucide-react"

const courses = [
  {
    id: "1",
    title: "Advanced Powertrain Engineering",
    category: "Powertrain",
    description: "Master modern powertrain systems including hybrid and electric architectures",
    progress: 65,
    duration: "12 hours",
    lessons: 24,
    level: "Advanced" as const,
    image: "/modern-engine-powertrain-system.jpg",
  },
  {
    id: "2",
    title: "Automotive Electronics Fundamentals",
    category: "Electronics",
    description: "Learn the basics of automotive electrical systems and ECU programming",
    progress: 30,
    duration: "8 hours",
    lessons: 16,
    level: "Beginner" as const,
    image: "/automotive-electronics-circuit-board.jpg",
  },
  {
    id: "3",
    title: "ADAS Sensor Fusion",
    category: "ADAS",
    description: "Deep dive into sensor fusion algorithms for autonomous driving systems",
    duration: "15 hours",
    lessons: 30,
    level: "Advanced" as const,
    image: "/adas-sensors-on-modern-car.jpg",
  },
  {
    id: "4",
    title: "Electric Vehicle Platform Design",
    category: "Vehicle Platforms",
    description: "Design principles for modern EV platforms and battery integration",
    progress: 80,
    duration: "10 hours",
    lessons: 20,
    level: "Intermediate" as const,
    image: "/electric-vehicle-platform-chassis.jpg",
  },
  {
    id: "5",
    title: "Engine Control Systems",
    category: "Powertrain",
    description: "Comprehensive guide to ECU calibration and engine management systems",
    duration: "14 hours",
    lessons: 28,
    level: "Intermediate" as const,
    image: "/engine-control-unit-ecu.jpg",
  },
  {
    id: "6",
    title: "Vehicle Network Protocols",
    category: "Electronics",
    description: "Master CAN, LIN, FlexRay, and Ethernet automotive communication protocols",
    progress: 45,
    duration: "9 hours",
    lessons: 18,
    level: "Intermediate" as const,
    image: "/automotive-network-communication.jpg",
  },
]

export default function CoursesPage() {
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

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const inProgressCourses = courses.filter((c) => c.progress && c.progress > 0)

  return (
    <div className="min-h-screen">
      <Header />
      <BreadcrumbNav />
      <Sidebar />

      <main className="ml-64 pt-28">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">My Courses</h1>
            <p className="text-muted-foreground">Continue your learning journey</p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search courses..."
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
                        <label className="text-xs font-semibold mb-1.5 block text-muted-foreground">Topic</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-border rounded-[5px] bg-background">
                          <option>All Topics</option>
                          <option>Powertrain</option>
                          <option>Electronics</option>
                          <option>ADAS</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold mb-1.5 block text-muted-foreground">Duration</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-border rounded-[5px] bg-background">
                          <option>Any Duration</option>
                          <option>1-4 Weeks</option>
                          <option>1-3 Months</option>
                          <option>3-6 Months</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold mb-1.5 block text-muted-foreground">Level</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-border rounded-[5px] bg-background">
                          <option>All Levels</option>
                          <option>Beginner</option>
                          <option>Intermediate</option>
                          <option>Advanced</option>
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

          {/* In Progress Section */}
          {inProgressCourses.length > 0 && selectedCategory === "All" && !searchQuery && (
            <div className="mb-12">
              <h2 className="text-xl font-semibold mb-4">Continue Learning</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {inProgressCourses.map((course) => (
                  <CourseCard key={course.id} {...course} />
                ))}
              </div>
            </div>
          )}

          {/* All Courses */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">{selectedCategory === "All" ? "All Courses" : selectedCategory}</h2>
              <span className="text-sm text-muted-foreground">
                {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}
              </span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} {...course} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
