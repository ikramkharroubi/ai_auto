"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MoreVertical, Play } from "lucide-react"
import Link from "next/link"

interface ContinueLearningProps {
  courseTitle?: string
  courseProgress?: number
  estimatedCompletion?: string
  projectTitle?: string
  videoDuration?: string
  provider?: string
}

export function ContinueLearning({
  courseTitle = "Build a Full Website using WordPress",
  courseProgress = 0,
  estimatedCompletion = "Dec 14, 2025",
  projectTitle = "Welcome to Your Guided Project!",
  videoDuration = "Video (1 minute)",
  provider = "Coursera",
}: ContinueLearningProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Continue your learning</h2>
      <Card className="border border-border/50 bg-white rounded-[6px]">
        <CardContent className="p-2">
          <div className="flex items-start gap-2">
            {/* Left Section - Course Info */}
            <div className="flex-1 min-w-0 mr-2">
              <div className="flex items-center gap-2 mb-0.5 pl-2">
                <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center shrink-0">
                  <span className="text-white text-[9px] font-bold leading-none">{provider.charAt(0)}</span>
                </div>
                <span className="text-xs text-muted-foreground">{provider}</span>
              </div>
              <h3 className="font-semibold text-sm mb-0.5 leading-tight pl-2">{courseTitle}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed pl-2 mb-1">
                Course · {courseProgress}% complete · Estimated completion: {estimatedCompletion}
              </p>
              <div className="pl-2 max-w-lg">
                <Progress value={courseProgress} className="h-1" />
              </div>
            </div>

            {/* Right Section - Project Info */}
            <div className="flex items-start gap-2 mr-2">
              <div className="w-96 min-w-0 border border-gray-200 rounded-[6px] p-3">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-semibold text-sm leading-tight">{projectTitle}</h4>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-7 px-3 rounded font-semibold shrink-0 mt-0.5" asChild>
                    <Link href="/courses/1">
                      Get started
                    </Link>
                  </Button>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 border border-muted-foreground/30 rounded flex items-center justify-center shrink-0">
                    <Play className="h-2.5 w-2.5 text-muted-foreground fill-muted-foreground ml-0.5" />
                  </div>
                  <span className="text-xs text-muted-foreground">{videoDuration}</span>
                </div>
              </div>
              <button className="text-muted-foreground hover:text-foreground shrink-0 mt-0.5">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

