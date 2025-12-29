import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SimulatorDialog } from "@/components/simulator-dialog"
import type { LucideIcon } from "lucide-react"
import { Lock, Moon, Sun, FileText, Info } from "lucide-react"
import { ModelViewer3D } from "@/components/model-viewer-3d"
import { useState } from "react"

interface SimulationCardProps {
  id: string
  title: string
  description: string
  icon: LucideIcon
  available: boolean
  category: string
  image: string
  modelPath?: string
}

export function SimulationCard({
  id,
  title,
  description,
  icon: Icon,
  available,
  category,
  image,
  modelPath,
}: SimulationCardProps) {
  const [darkMode, setDarkMode] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const [showSimulator, setShowSimulator] = useState(false)

  const toggleDarkMode = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDarkMode(!darkMode)
  }

  const handleInfoClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setShowInfo(true)
  }

  const handleCardClick = (e: React.MouseEvent) => {
    if (available && modelPath) {
      e.preventDefault()
      e.stopPropagation()
      setShowSimulator(true)
    }
  }

  const content = (
    <Card
      className={`group relative overflow-hidden border border-gray-200 bg-white h-full transition-all duration-200 shadow-sm ${
        available ? "hover:shadow-md cursor-pointer" : "opacity-60"
      }`}
      style={{ paddingTop: 0, position: 'relative' }}
      onClick={handleCardClick}
    >
      <CardContent className="relative p-0">
        {/* Image/3D Model Section */}
        <div 
          className="aspect-video relative overflow-hidden" 
          style={{ background: 'radial-gradient(circle at center, #f0f0f0 0%, #e9e9e9 50%, #d4d4d4 100%)' }}
        >
          {modelPath ? (
            <div className="absolute inset-0 w-full h-full">
              <ModelViewer3D modelPath={modelPath} uniqueId={id} darkMode={darkMode} />
            </div>
          ) : (
            <img
              src={image || "/placeholder.svg"}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Controls - Dark Mode and Info Icon */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            {/* Info Icon */}
            <button
              onClick={handleInfoClick}
              className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm border border-gray-200"
              aria-label="View model information"
            >
              <Info className="h-4 w-4 text-gray-700" />
            </button>
            {/* Dark Mode Toggle Icon */}
            <button
              onClick={toggleDarkMode}
              className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm border border-gray-200"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="h-4 w-4 text-gray-700" />
              ) : (
                <Moon className="h-4 w-4 text-gray-700" />
              )}
            </button>
            {!available && (
              <Badge className="bg-gray-100 text-gray-600 border-0 rounded-full px-3 py-1 text-xs font-medium">
                <Lock className="h-3 w-3 mr-1" />
                Locked
              </Badge>
            )}
          </div>

          {/* Category */}
          <div className="absolute bottom-4 left-4 z-10">
            <Badge className="bg-gray-200 text-gray-700 border-0 rounded-full px-3 py-1 text-xs font-medium">
              {category}
            </Badge>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 bg-white">
          <h3 className="font-semibold text-lg mb-2 text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <>
      {!available ? (
        content
      ) : (
        <div>{content}</div>
      )}
      
      {/* Full Screen Simulator Dialog */}
      {available && modelPath && (
        <SimulatorDialog
          open={showSimulator}
          onOpenChange={setShowSimulator}
          title={title}
          description={description}
          category={category}
          icon={Icon}
          modelPath={modelPath}
        />
      )}
      
      {/* Minimalistic Info Dialog */}
      <Dialog open={showInfo} onOpenChange={setShowInfo}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">{title}</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground mt-2">
              {description}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2">
              <Badge className="bg-gray-200 text-gray-700 border-0 rounded-full px-3 py-1 text-xs font-medium">
                {category}
              </Badge>
              {available ? (
                <Badge className="bg-green-100 text-green-700 border-0 rounded-full px-3 py-1 text-xs font-medium">
                  Available
                </Badge>
              ) : (
                <Badge className="bg-gray-100 text-gray-600 border-0 rounded-full px-3 py-1 text-xs font-medium">
                  <Lock className="h-3 w-3 mr-1" />
                  Locked
                </Badge>
              )}
            </div>
            {modelPath && (
              <div className="text-sm text-muted-foreground">
                <p className="font-medium mb-1">3D Model:</p>
                <p className="text-xs">Interactive 3D visualization with hover controls</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
