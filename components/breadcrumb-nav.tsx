"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, ChevronRight } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

// Map of route segments to display names
const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  courses: "Browse",
  simulations: "Simulations",
  vehicles: "Vehicles",
  "computer-science": "Computer Science",
  "software-development": "Software Development",
  learn: "Learn",
}

// Custom labels for specific routes
const customLabels: Record<string, string> = {
  "/": "Home",
  "/dashboard": "Dashboard",
  "/courses": "Browse",
  "/simulations": "Simulations",
  "/vehicles": "Vehicles",
}

function formatSegment(segment: string): string {
  // Check if we have a custom label
  if (routeLabels[segment]) {
    return routeLabels[segment]
  }
  
  // Handle numeric IDs - could be course IDs, etc.
  if (/^\d+$/.test(segment)) {
    return "Course"
  }
  
  // Replace hyphens with spaces and capitalize
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

export function BreadcrumbNav() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  // Don't render until mounted (client-side only)
  if (!mounted) {
    return null
  }

  // Don't show breadcrumb on home page or dashboard page
  if (pathname === "/" || pathname === "/dashboard") {
    return null
  }

  // Check if we're on a page with sidebar (courses pages)
  const hasSidebar = pathname.startsWith("/courses") || pathname.startsWith("/simulations") || pathname.startsWith("/vehicles")

  // Split pathname into segments
  const segments = pathname.split("/").filter(Boolean)

  // Build breadcrumb items
  const items = [
    {
      label: "Home",
      href: "/",
      isLast: false,
    },
  ]

  // Add intermediate segments
  segments.forEach((segment, index) => {
    const isLast = index === segments.length - 1
    const href = "/" + segments.slice(0, index + 1).join("/")
    const label = customLabels[href] || formatSegment(segment)

    items.push({
      label,
      href,
      isLast,
    })
  })

  return (
    <div className={`fixed top-16 z-40 border-b border-border/50 bg-white ${hasSidebar ? 'left-64 right-0' : 'left-0 right-0'}`}>
      <div className={`${hasSidebar ? 'px-4' : 'container mx-auto px-4'} py-3`}>
        <Breadcrumb>
          <BreadcrumbList className="text-sm text-muted-foreground">
            {items.map((item, index) => (
              <React.Fragment key={item.href}>
                <BreadcrumbItem>
                  {index === 0 ? (
                    // Home icon for first item
                    item.isLast ? (
                      <BreadcrumbPage className="flex items-center gap-1.5">
                        <Home className="h-4 w-4 text-muted-foreground" />
                        <span>{item.label}</span>
                      </BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link href={item.href} className="flex items-center gap-1.5 hover:text-foreground">
                          <Home className="h-4 w-4 text-muted-foreground" />
                          <span>{item.label}</span>
                        </Link>
                      </BreadcrumbLink>
                    )
                  ) : item.isLast ? (
                    // Last item - not clickable
                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                  ) : (
                    // Intermediate items - clickable
                    <BreadcrumbLink asChild>
                      <Link href={item.href}>{item.label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {index < items.length - 1 && (
                  <BreadcrumbSeparator>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BreadcrumbSeparator>
                )}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  )
}

