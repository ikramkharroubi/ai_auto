"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Bell, User } from "lucide-react"

function Header() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const isCoursesPage = mounted && pathname === "/courses"
  
  return (
    <header className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className={`container mx-auto px-4 h-16 flex items-center justify-between ${isCoursesPage ? 'ml-[610px]' : ''}`}>
        <Link href="/dashboard" className="flex items-center">
          <Image 
            src="/logo.png" 
            alt="AutoSense AI Logo" 
            width={32} 
            height={32}
            className="h-8 w-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/courses"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Courses
          </Link>
          <Link
            href="/simulations"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Simulations
          </Link>
          <Link
            href="/vehicles"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Vehicles
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-destructive rounded-full" />
          </Button>

          {/* Profile */}
          <Button variant="ghost" size="icon" className="rounded-full">
            <User className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
      </div>
    </header>
  )
}

export { Header }
