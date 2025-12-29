"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Share2, Plus, Code, Star, Heart, Eye, Moon, Sun, Layers, Maximize, Minimize } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { EnvironmentSimulator } from "@/components/environment-simulator"

interface SimulatorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  category: string
  icon: LucideIcon
  modelPath?: string
}

export function SimulatorDialog({
  open,
  onOpenChange,
  title,
  description,
  category,
  icon: Icon,
  modelPath,
}: SimulatorDialogProps) {
  const [darkMode, setDarkMode] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Handle fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      // Enter fullscreen
      const dialogElement = document.querySelector('[role="dialog"]') as HTMLElement
      if (dialogElement) {
        dialogElement.requestFullscreen().then(() => {
          setIsFullscreen(true)
        }).catch((err) => {
          console.error('Error attempting to enable fullscreen:', err)
        })
      }
    } else {
      // Exit fullscreen
      document.exitFullscreen().then(() => {
        setIsFullscreen(false)
      }).catch((err) => {
        console.error('Error attempting to exit fullscreen:', err)
      })
    }
  }

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="!max-w-[70vw] !w-[70vw] !h-[75vh] !max-h-[75vh] !p-0 !gap-0 overflow-hidden !flex !flex-col !translate-x-[-50%] !translate-y-[-50%] !top-[50%] !left-[50%] [&>button]:z-[100] rounded-[4px]"
        showCloseButton={true}
      >
        <DialogTitle className="sr-only">{title} - 3D Model</DialogTitle>
        {/* Top Spacing */}
        <div className="h-4"></div>
        <div className="flex-1 flex overflow-y-auto h-full">
          {/* Main Content Area - Left Side */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Padding */}
            <div className="h-4"></div>
            {/* Environment Simulator Card */}
            <div className="relative bg-card border border-border h-[740px] flex-shrink-0 overflow-hidden mx-6 rounded-[4px]" style={{ pointerEvents: 'auto' }}>
              {/* Environment Simulator with XYZ axes */}
              <EnvironmentSimulator 
                darkMode={darkMode} 
                className="w-full h-full" 
                modelPath={modelPath}
              />
              {/* Dark/Gray Mode Toggle Button */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-lg border border-border pointer-events-auto"
                aria-label="Toggle dark mode"
                style={{ pointerEvents: 'auto', zIndex: 20 }}
              >
                {darkMode ? (
                  <Sun className="h-5 w-5 text-foreground" />
                ) : (
                  <Moon className="h-5 w-5 text-foreground" />
                )}
              </button>
              
              {/* Small Icons in Bottom Right */}
              <div className="absolute bottom-4 right-4 z-50 flex items-center gap-2" style={{ pointerEvents: 'auto' }}>
                <button
                  className="w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-lg border border-border"
                  aria-label="Layers"
                  style={{ pointerEvents: 'auto', zIndex: 50 }}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    // Layers functionality can be added here
                    console.log('Layers clicked')
                  }}
                >
                  <Layers className="h-4 w-4 text-foreground" />
                </button>
                <button
                  className="w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-lg border border-border"
                  aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                  style={{ pointerEvents: 'auto', zIndex: 50 }}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    toggleFullscreen()
                  }}
                >
                  {isFullscreen ? (
                    <Minimize className="h-4 w-4 text-foreground" />
                  ) : (
                    <Maximize className="h-4 w-4 text-foreground" />
                  )}
                </button>
              </div>
            </div>

            {/* Model Information Section - Below Viewer (like Sketchfab) */}
            <div className="bg-background border-t border-border/50 px-6 py-5 mx-0">
              {/* Title and Creator Row */}
              <div className="mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-2xl font-semibold">{title}</h2>
                  <span className="text-sm text-muted-foreground">3D Model</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium">AutoSense</span>
                  </div>
                  <Button variant="default" size="sm" className="h-8 px-4 bg-blue-600 hover:bg-blue-700 text-white">
                    FOLLOW
                  </Button>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <button className="hover:text-foreground transition-colors">+ Add To</button>
                  <button className="hover:text-foreground transition-colors">&lt;/&gt; Embed</button>
                  <button className="hover:text-foreground transition-colors">→ Share</button>
                </div>
              </div>

              {/* Stats and Description Row */}
              <div className="flex items-start justify-between gap-6 mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-6 text-sm text-muted-foreground mb-3">
                    <div>
                      <span className="font-medium">▲ Triangles:</span> 3.5M
                    </div>
                    <div>
                      <span className="font-medium">▵ Vertices:</span> 1.8M
                    </div>
                    <a href="#" className="text-blue-600 hover:underline">More model information</a>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{description}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    <span className="font-medium">8.5k</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">63</span>
                  </div>
                  <button className="text-sm text-muted-foreground hover:text-foreground">Report</button>
                </div>
              </div>

              {/* Overview Section */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Overview</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  This detailed 3D model provides an in-depth exploration of automotive transmission systems, 
                  showcasing the intricate mechanisms that enable power transfer from the engine to the wheels. 
                  The model includes all major components such as gears, shafts, clutches, and synchronizers, 
                  allowing for comprehensive study and understanding of transmission operation.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Perfect for educational purposes, engineering analysis, and automotive training programs. 
                  The model features high-quality textures and accurate proportions based on real-world 
                  transmission systems used in modern vehicles.
                </p>
              </div>

              {/* About Section */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">About This Model</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  This transmission system model represents a comprehensive study of automotive powertrain 
                  components. It includes detailed representations of manual, automatic, CVT (Continuously 
                  Variable Transmission), and dual-clutch transmission systems.
                </p>
                <div className="space-y-2 mb-3">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Key Features:</span>
                  </p>
                  <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1 ml-2">
                    <li>High-resolution 3D geometry with 3.5M triangles</li>
                    <li>Accurate gear ratio visualization</li>
                    <li>Interactive component exploration</li>
                    <li>Multiple transmission type representations</li>
                    <li>Detailed internal mechanism views</li>
                  </ul>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The model is optimized for real-time rendering while maintaining exceptional detail. 
                  All components are properly named and organized for easy navigation and study.
                </p>
              </div>

              {/* Technical Specifications */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Technical Specifications</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-muted-foreground">File Format:</span>
                    <span className="ml-2">GLTF 2.0</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Texture Resolution:</span>
                    <span className="ml-2">2048x2048</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Polygon Count:</span>
                    <span className="ml-2">3.5M triangles</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Vertex Count:</span>
                    <span className="ml-2">1.8M vertices</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">File Size:</span>
                    <span className="ml-2">3.9 MB</span>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Materials:</span>
                    <span className="ml-2">PBR (Physically Based Rendering)</span>
                  </div>
                </div>
              </div>

              {/* Usage Information */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Usage Information</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  This model is suitable for educational purposes, technical documentation, training materials, 
                  and automotive engineering projects. It can be used in virtual reality applications, 
                  interactive learning platforms, and technical presentations.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  For commercial use or licensing inquiries, please contact AutoSense. The model is provided 
                  with detailed documentation and can be customized to meet specific requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Collections (like Sketchfab) */}
          <div className="w-96 min-w-[384px] border-l border-border/50 bg-muted/30 flex-shrink-0">
            {/* Top Padding for Sidebar */}
            <div className="h-4 bg-muted/30"></div>
            <div className="p-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">
                IN COLLECTIONS
              </h3>
              
              {/* Collection Cards */}
              <div className="space-y-4 mb-8">
                {[
                  { 
                    title: "ff", 
                    author: "tysonmillty665", 
                    views: "3.9k", 
                    likes: 148, 
                    thumbnails: 3
                  },
                  { 
                    title: "fnaf vhs horror", 
                    author: "tysonmillty665", 
                    views: "2.2k", 
                    likes: 74, 
                    thumbnails: 3
                  },
                  { 
                    title: "发动机", 
                    author: "guoye123", 
                    views: "180", 
                    likes: 48, 
                    thumbnails: 3
                  },
                  { 
                    title: "Automotive Parts", 
                    author: "carDesigner", 
                    views: "5.2k", 
                    likes: 203, 
                    thumbnails: 3
                  },
                  { 
                    title: "Engine Components", 
                    author: "mechEngineer", 
                    views: "4.1k", 
                    likes: 156, 
                    thumbnails: 3
                  },
                  { 
                    title: "Transmission Systems", 
                    author: "autoTech", 
                    views: "6.8k", 
                    likes: 312, 
                    thumbnails: 3
                  },
                ].map((collection, idx) => (
                  <div key={idx} className="bg-background border border-border/50 rounded-lg overflow-hidden hover:border-primary/50 transition-all hover:shadow-md cursor-pointer">
                    {/* Thumbnails Row */}
                    <div className="grid grid-cols-3 gap-0.5 p-0.5 bg-muted">
                      {Array.from({ length: collection.thumbnails }).map((_, i) => (
                        <div 
                          key={i} 
                          className="aspect-square bg-muted/50 flex items-center justify-center"
                        >
                          <Icon className="h-6 w-6 text-muted-foreground/30" />
                        </div>
                      ))}
                    </div>
                    {/* Collection Info */}
                    <div className="p-3">
                      <h4 className="font-medium text-sm mb-1">{collection.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">by {collection.author}</p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{collection.views}</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{collection.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
