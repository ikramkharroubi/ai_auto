"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Video,
  BookOpen,
  ClipboardCheck,
  ChevronDown,
  ChevronUp,
  Check,
  Calendar,
  FileText,
  MessageSquare,
  Code,
} from "lucide-react"
import { cn } from "@/lib/utils"

const courseData = {
  id: "1",
  title: "Advanced Powertrain Engineering",
  category: "Powertrain",
  level: "Advanced",
  description:
    "Master modern powertrain systems including hybrid and electric architectures. This comprehensive course covers engine dynamics, transmission systems, hybrid powertrains, and electrification strategies.",
  instructor: "Dr. James Richardson",
  duration: "12 hours",
  totalLessons: 24,
  progress: 5,
  modules: [
    {
      id: "1",
      title: "Module 1: Introduction to Powertrain Systems",
      duration: "1h 44min",
      videos: 14,
      lectures: 11,
      simulations: 3,
      devoirs: 5,
      plugins: 2,
      lessons: [
        {
          id: "1-1",
          title: "Overview of Modern Powertrains",
          type: "video",
          duration: "15:30",
          completed: false,
        },
        { id: "1-2", title: "Engine Fundamentals", type: "video", duration: "22:45", completed: false },
        { id: "1-3", title: "Transmission Types", type: "video", duration: "18:20", completed: false },
        { id: "1-4", title: "Powertrain Efficiency", type: "lecture", duration: "12:15", completed: false },
        { id: "1-5", title: "Week 1 Review Quiz", type: "quiz", duration: "30 min", completed: false },
      ],
    },
    {
      id: "2",
      title: "Module 2: Hybrid Powertrain Architecture",
      duration: "2h 15min",
      videos: 12,
      lectures: 8,
      simulations: 4,
      devoirs: 3,
      plugins: 1,
      lessons: [
        { id: "2-1", title: "Series Hybrid Systems", type: "video", duration: "25:10", completed: false },
        { id: "2-2", title: "Parallel Hybrid Systems", type: "video", duration: "28:45", completed: false },
        { id: "2-3", title: "Power Split Configurations", type: "video", duration: "20:30", completed: false },
        { id: "2-4", title: "Hybrid Control Strategies", type: "lecture", duration: "18:00", completed: false },
        { id: "2-5", title: "Hybrid System Simulation", type: "simulation", duration: "45 min", completed: false },
      ],
    },
    {
      id: "3",
      title: "Module 3: Electric Powertrain Components",
      duration: "1h 56min",
      videos: 10,
      lectures: 9,
      simulations: 5,
      devoirs: 4,
      plugins: 2,
      lessons: [
        { id: "3-1", title: "Electric Motors", type: "video", duration: "19:15", completed: false },
        { id: "3-2", title: "Battery Systems", type: "video", duration: "24:00", completed: false },
        { id: "3-3", title: "Power Electronics", type: "video", duration: "22:30", completed: false },
        { id: "3-4", title: "Thermal Management", type: "lecture", duration: "16:45", completed: false },
        { id: "3-5", title: "Battery Sizing Assignment", type: "assignment", duration: "1 week", completed: false },
      ],
    },
    {
      id: "4",
      title: "Module 4: Control Systems",
      duration: "2h 30min",
      videos: 8,
      lectures: 6,
      simulations: 3,
      devoirs: 2,
      plugins: 1,
      lessons: [
        { id: "4-1", title: "ECU Programming", type: "video", duration: "30:00", completed: false },
        { id: "4-2", title: "Sensor Integration", type: "video", duration: "25:30", completed: false },
        { id: "4-3", title: "CAN Bus Communication", type: "lecture", duration: "20:15", completed: false },
      ],
    },
    {
      id: "5",
      title: "Module 5: Testing & Validation",
      duration: "1h 45min",
      videos: 6,
      lectures: 5,
      simulations: 2,
      devoirs: 3,
      plugins: 1,
      lessons: [
        { id: "5-1", title: "Dynamometer Testing", type: "video", duration: "22:00", completed: false },
        { id: "5-2", title: "Emissions Testing", type: "video", duration: "18:30", completed: false },
        { id: "5-3", title: "Final Project", type: "assignment", duration: "2 weeks", completed: false },
      ],
    },
  ],
  resources: [
    { name: "Course Handbook - Powertrain Engineering.pdf", size: "4.2 MB", type: "PDF" },
    { name: "Hybrid System Diagrams.zip", size: "12.8 MB", type: "ZIP" },
    { name: "Calculation Worksheets.xlsx", size: "1.5 MB", type: "XLSX" },
  ],
}

export default function CourseLearnPage() {
  const router = useRouter()
  const [expandedModules, setExpandedModules] = useState<string[]>(["1"])
  const [activeModule, setActiveModule] = useState("1")
  const [expandedSections, setExpandedSections] = useState<string[]>([])

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => (prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]))
  }

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
    )
  }

  const getLessonIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-5 w-5" />
      case "lecture":
      case "reading":
        return <BookOpen className="h-5 w-5" />
      case "quiz":
      case "assignment":
        return <FileText className="h-5 w-5" />
      case "discussion":
        return <MessageSquare className="h-5 w-5" />
      case "lab":
        return <Code className="h-5 w-5" />
      default:
        return <Video className="h-5 w-5" />
    }
  }

  const activeModuleData = courseData.modules.find((m) => m.id === activeModule)

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />

      <div className="flex pt-16">
        {/* Left Sidebar - Course Material */}
        <aside className="w-64 border-r border-border bg-card h-[calc(100vh-4rem)] sticky top-16 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-border">
            <button
              onClick={() => setExpandedModules(expandedModules.length > 0 ? [] : courseData.modules.map((m) => m.id))}
              className="flex items-center gap-2 text-sm font-semibold mb-4"
            >
              {expandedModules.length > 0 ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              Course Material
            </button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4">
              {courseData.modules.map((module, moduleIndex) => (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module.id)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left mb-1",
                    activeModule === module.id
                      ? "bg-primary/10 border-l-4 border-primary"
                      : "hover:bg-muted border-l-4 border-transparent",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold flex-shrink-0",
                      activeModule === module.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {moduleIndex < 1 ? <Check className="h-4 w-4" /> : moduleIndex + 1}
                  </div>
                  <span className="font-medium text-sm">Module {moduleIndex + 1}</span>
                </button>
              ))}
            </div>
          </ScrollArea>
        </aside>

        {/* Main Content Area - Centered with white background */}
        <main className="flex-1 overflow-auto bg-muted/30">
          <div className="max-w-4xl mx-auto p-8">
            <div className="bg-white rounded-[5px] shadow-sm border border-border p-8">
              {/* Module Header */}
              <div className="mb-6">
                <button onClick={() => toggleModule(activeModule)} className="flex items-center gap-2 text-sm mb-3">
                  {expandedModules.includes(activeModule) ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                  <span className="font-semibold">{activeModuleData?.title}</span>
                </button>

                <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Video className="h-4 w-4" />
                    <span>{activeModuleData?.duration} of videos left</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span>1 graded assessment left</span>
                  </div>
                </div>

                {/* Module Description */}
                <p className="text-sm text-foreground mb-4 leading-relaxed">
                  This week, you'll extend linear regression to handle multiple input features. You'll also learn some
                  methods for improving your model's training and performance, such as vectorization, feature scaling,
                  feature engineering and polynomial regression. At the end of the week, you'll get to practice
                  implementing linear regression in code.
                </p>

                {/* Show Learning Objectives */}
                <button className="text-sm text-primary font-medium hover:underline">⌄ Show Learning Objectives</button>
              </div>

              {expandedModules.includes(activeModule) && (
                <div className="space-y-4">
                  {/* Section 1: Multiple linear regression */}
                  <div className="border-t border-border pt-4">
                    <button
                      onClick={() => toggleSection("section-1")}
                      className="flex items-center gap-2 text-sm font-medium mb-4 hover:text-primary"
                    >
                      {expandedSections.includes("section-1") ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                      Multiple linear regression
                    </button>

                    {expandedSections.includes("section-1") && (
                      <div className="space-y-3 ml-6">
                        {/* Lesson 1 */}
                        <div className="flex items-center justify-between py-3 border-b border-border">
                          <div className="flex items-center gap-3">
                            <Video className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <h4 className="text-sm font-medium mb-0.5">Multiple features</h4>
                              <p className="text-xs text-muted-foreground">Video • 9 min</p>
                            </div>
                          </div>
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Resume
                          </Button>
                        </div>

                        {/* Lesson 2 */}
                        <div className="flex items-center justify-between py-3 border-b border-border">
                          <div className="flex items-center gap-3">
                            <Video className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <h4 className="text-sm font-medium mb-0.5">Vectorization part 1</h4>
                              <p className="text-xs text-muted-foreground">Video • 6 min</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Start
                          </Button>
                        </div>

                        {/* Lesson 3 */}
                        <div className="flex items-center justify-between py-3 border-b border-border">
                          <div className="flex items-center gap-3">
                            <Video className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <h4 className="text-sm font-medium mb-0.5">Vectorization part 2</h4>
                              <p className="text-xs text-muted-foreground">Video • 6 min</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Start
                          </Button>
                        </div>

                        {/* Lesson 4 - Lab */}
                        <div className="flex items-center justify-between py-3 border-b border-border">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <h4 className="text-sm font-medium mb-0.5">
                                Optional lab: Python, NumPy and vectorization
                              </h4>
                              <p className="text-xs text-muted-foreground">Lab • 1h</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Start
                          </Button>
                        </div>

                        {/* Lesson 5 */}
                        <div className="flex items-center justify-between py-3 border-b border-border">
                          <div className="flex items-center gap-3">
                            <Video className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <h4 className="text-sm font-medium mb-0.5">
                                Gradient descent for multiple linear regression
                              </h4>
                              <p className="text-xs text-muted-foreground">Video • 7 min</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Start
                          </Button>
                        </div>

                        {/* Lesson 6 - Lab */}
                        <div className="flex items-center justify-between py-3">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <h4 className="text-sm font-medium mb-0.5">Optional Lab: Multiple linear regression</h4>
                              <p className="text-xs text-muted-foreground">Lab • 1h</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Start
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Section 2: Feature scaling */}
                  <div className="border-t border-border pt-4">
                    <button
                      onClick={() => toggleSection("section-2")}
                      className="flex items-center gap-2 text-sm font-medium mb-4 hover:text-primary"
                    >
                      {expandedSections.includes("section-2") ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                      Feature scaling and learning rate
                    </button>

                    {expandedSections.includes("section-2") && (
                      <div className="space-y-3 ml-6">
                        <div className="flex items-center justify-between py-3 border-b border-border">
                          <div className="flex items-center gap-3">
                            <Video className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <h4 className="text-sm font-medium mb-0.5">Feature scaling techniques</h4>
                              <p className="text-xs text-muted-foreground">Video • 8 min</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Start
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Section 3: Practice Quiz */}
                  <div className="border-t border-border pt-4">
                    <button
                      onClick={() => toggleSection("section-3")}
                      className="flex items-center gap-2 text-sm font-medium hover:text-primary"
                    >
                      {expandedSections.includes("section-3") ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                      Week 2 Practice Quiz
                    </button>

                    {expandedSections.includes("section-3") && (
                      <div className="space-y-3 ml-6 mt-4">
                        <div className="flex items-center justify-between py-3">
                          <div className="flex items-center gap-3">
                            <ClipboardCheck className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <h4 className="text-sm font-medium mb-0.5">Graded Quiz: Test your understanding</h4>
                              <p className="text-xs text-muted-foreground">Graded Assignment • 45 min • Grade: --</p>
                            </div>
                          </div>
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Get started
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-80 flex-shrink-0 border-l border-border bg-card h-[calc(100vh-4rem)] sticky top-16 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Course Timeline */}
            <div className="bg-white rounded-[5px] shadow-sm border border-border p-5">
              <h3 className="font-semibold text-base mb-4">Course timeline</h3>
              <div className="space-y-4">
                {/* Start Date */}
                <div className="flex items-start gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span className="text-sm text-muted-foreground">Start date: January 6, 2025</span>
                </div>

                {/* Deadlines Section */}
                <div>
                  <p className="text-sm text-muted-foreground mb-3">Your next two deadlines</p>
                  <div className="space-y-3 pl-6 border-l-2 border-dashed border-border">
                    {/* Deadline 1 */}
                    <div>
                      <button className="text-sm text-primary font-medium hover:underline block mb-1">
                        Practice quiz: Multiple linear regression
                      </button>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-[5px] font-medium">Due in 11 days</span>
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-[5px]">Graded Assignment</span>
                      </div>
                    </div>

                    {/* Deadline 2 */}
                    <div>
                      <button className="text-sm text-primary font-medium hover:underline block mb-1">
                        Practice quiz: Gradient descent in practice
                      </button>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-[5px] font-medium">Due in 11 days</span>
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-[5px]">Graded Assignment</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* End Date */}
                <div className="flex items-start gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span className="text-sm text-muted-foreground">Estimated end date: January 27, 2025</span>
                </div>
              </div>
            </div>

            {/* Weekly Goal Progress Tracker */}
            <div className="bg-white rounded-[5px] shadow-sm border border-border p-5">
              <h3 className="font-semibold text-base mb-2">Weekly goal progress tracker</h3>
              <p className="text-sm text-muted-foreground mb-4">
                You're on track with your 7-day learning goal this week. Keep up the excellent work!
              </p>

              {/* Progress Circles */}
              <div className="flex items-center gap-2 mb-4">
                {[1, 2, 3, 4].map((day) => (
                  <div
                    key={day}
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground"
                  >
                    <Check className="h-4 w-4" />
                  </div>
                ))}
                {[5, 6, 7].map((day) => (
                  <div
                    key={day}
                    className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-border text-muted-foreground"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <button className="text-sm text-primary font-medium hover:underline">Edit my goal</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
