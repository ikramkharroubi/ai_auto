"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { BookOpen, Library, Cpu, Award, Home, Box } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "My Courses", href: "/courses/my-courses", icon: BookOpen },
  { name: "Library", href: "/courses/library", icon: Library },
  { name: "Simulations", href: "/simulations", icon: Cpu },
  { name: "3D Simulator", href: "/simulator", icon: Box },
  { name: "Certifications", href: "/courses/certifications", icon: Award },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r border-border/50 bg-card">
      <nav className="p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border/50">
        <div className="rounded-lg bg-primary/10 border border-primary/20 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Image 
              src="/logo.png" 
              alt="AutoSense AI Logo" 
              width={20} 
              height={20}
              className="h-5 w-auto"
            />
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            Upgrade for unlimited access to all courses and simulations
          </p>
          <Link
            href="/upgrade"
            className="block w-full text-center bg-primary text-primary-foreground text-xs font-medium py-2 rounded-md hover:bg-primary/90 transition-colors"
          >
            Upgrade Now
          </Link>
        </div>
      </div>
    </aside>
  )
}
