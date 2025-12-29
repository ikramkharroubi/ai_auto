"use client"

import React, { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { VideoPlayer } from "@/components/video-player"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
  CheckCircle2,
  Circle,
  Download,
  FileText,
  Car,
  Play,
  Video,
  BookOpen,
  Cable as Cube,
  ClipboardCheck,
  Puzzle,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Send,
  Star,
  ThumbsUp,
  Clock,
  Calendar,
  Award,
} from "lucide-react"

const courseData = {
  id: "1",
  title: "Advanced Powertrain Engineering",
  category: "Powertrain",
  level: "Advanced",
  description:
    "Master modern powertrain systems including hybrid and electric architectures. This comprehensive course covers engine dynamics, transmission systems, hybrid powertrains, and electrification strategies.",
  instructor: "Dr. James Richardson",
  duration: "12 hours",
  lessons: 24,
  progress: 65,
  modules: [
    {
      id: "1",
      title: "Introduction to Powertrain Systems",
      duration: "2 hours to complete",
      description: "You will learn the fundamentals of powertrain systems, understand engine dynamics, transmission types, and how modern powertrain technology has evolved. This module covers the core components of conventional powertrains and sets the foundation for understanding hybrid and electric systems.",
      videos: 14,
      lectures: 11,
      simulations: 3,
      devoirs: 5,
      plugins: 2,
      videoLessons: [
        { id: "1-1", title: "Overview of Modern Powertrains", duration: "15:30", completed: true },
        { id: "1-2", title: "Engine Fundamentals", duration: "22:45", completed: true },
        { id: "1-3", title: "Transmission Types", duration: "18:20", completed: true },
        { id: "1-4", title: "Powertrain Efficiency", duration: "12:15", completed: false },
      ],
      readingLessons: [
        { id: "1-r1", title: "Powertrain System Overview", duration: "8 minutes", completed: true },
        { id: "1-r2", title: "Engine Components Guide", duration: "12 minutes", completed: false },
      ],
      assignmentLessons: [
        { id: "1-a1", title: "Week 1 Review Quiz", duration: "30 min", completed: false },
        { id: "1-a2", title: "Powertrain Analysis Exercise", duration: "45 min", completed: false },
      ],
      pluginLessons: [
        { id: "1-p1", title: "3D Engine Visualization", duration: "15 min", completed: false },
      ],
    },
    {
      id: "2",
      title: "Hybrid Powertrain Architecture",
      duration: "3 hours to complete",
      description: "Explore hybrid powertrain systems including series, parallel, and power-split configurations. Learn about hybrid control strategies and how to analyze hybrid system performance.",
      videos: 12,
      lectures: 8,
      simulations: 4,
      devoirs: 3,
      plugins: 1,
      videoLessons: [
        { id: "2-1", title: "Series Hybrid Systems", duration: "25:10", completed: true },
        { id: "2-2", title: "Parallel Hybrid Systems", duration: "28:45", completed: false },
        { id: "2-3", title: "Power Split Configurations", duration: "20:30", completed: false },
      ],
      readingLessons: [
        { id: "2-r1", title: "Hybrid System Architecture", duration: "10 minutes", completed: false },
      ],
      assignmentLessons: [
        { id: "2-a1", title: "Hybrid System Design", duration: "60 min", completed: false },
      ],
      pluginLessons: [
        { id: "2-p1", title: "Hybrid Simulation Tool", duration: "20 min", completed: false },
      ],
    },
    {
      id: "3",
      title: "Electric Powertrain Components",
      duration: "3 hours to complete",
      description: "Master electric powertrain components including electric motors, battery systems, and power electronics. Learn about motor selection, battery sizing, and power electronics integration.",
      videos: 10,
      lectures: 9,
      simulations: 5,
      devoirs: 4,
      plugins: 2,
      videoLessons: [
        { id: "3-1", title: "Electric Motors", duration: "19:15", completed: false },
        { id: "3-2", title: "Battery Systems", duration: "24:00", completed: false },
        { id: "3-3", title: "Power Electronics", duration: "22:30", completed: false },
      ],
      readingLessons: [
        { id: "3-r1", title: "Electric Motor Selection Guide", duration: "15 minutes", completed: false },
      ],
      assignmentLessons: [
        { id: "3-a1", title: "Battery Sizing Exercise", duration: "50 min", completed: false },
      ],
      pluginLessons: [
        { id: "3-p1", title: "EV Powertrain Simulator", duration: "25 min", completed: false },
      ],
    },
  ],
  resources: [
    { name: "Course Handbook - Powertrain Engineering.pdf", size: "4.2 MB", type: "PDF" },
    { name: "Hybrid System Diagrams.zip", size: "12.8 MB", type: "ZIP" },
    { name: "Calculation Worksheets.xlsx", size: "1.5 MB", type: "XLSX" },
    { name: "Reference Standards ISO 14229.pdf", size: "3.7 MB", type: "PDF" },
  ],
  vehicleModels: [
    { name: "Toyota Prius (2023)", type: "Hybrid", available: true },
    { name: "Tesla Model 3", type: "Electric", available: true },
    { name: "BMW i8", type: "Plug-in Hybrid", available: true },
  ],
  transcript: [
    {
      time: "00:00",
      text: "Welcome to Advanced Powertrain Engineering. In this lesson, we'll explore the fundamentals of modern powertrain systems.",
    },
    {
      time: "00:15",
      text: "A powertrain is the system that generates power and delivers it to the road surface. It consists of the engine, transmission, driveshafts, differentials, and the final drive components.",
    },
    {
      time: "00:45",
      text: "In recent years, powertrain technology has evolved dramatically with the introduction of hybrid and electric systems.",
    },
    {
      time: "01:10",
      text: "Traditional internal combustion engines are being supplemented or replaced by electric motors and battery systems.",
    },
    {
      time: "01:30",
      text: "Understanding these systems is crucial for automotive engineers working in the modern industry.",
    },
    {
      time: "01:50",
      text: "Let's begin by examining the core components of a conventional powertrain before moving to hybrid architectures.",
    },
    {
      time: "02:15",
      text: "The engine generates mechanical energy through the combustion of fuel. This energy is then transmitted through the transmission system.",
    },
    {
      time: "02:45",
      text: "The transmission allows the engine to operate at its optimal speed range while providing the necessary torque to the wheels.",
    },
  ],
}

export default function CourseDetailPage() {
  const pathname = usePathname()
  const [activeTab, setActiveTab] = useState("overview")
  const [chatMessage, setChatMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm your AI assistant. Ask me anything about this video lesson on powertrain systems.",
    },
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [expandedModules, setExpandedModules] = useState<string[]>(["1"])
  const [showModuleContent, setShowModuleContent] = useState<Record<string, boolean>>({ "1": true })
  const [isMounted, setIsMounted] = useState(false)

  const handleEnroll = () => {
    window.location.href = "/courses/1/learn"
  }

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return

    const newMessage = { role: "user" as const, content: chatMessage }
    setChatMessages([...chatMessages, newMessage])
    setChatMessage("")

    // Simulate AI response
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "That's a great question! Based on the course material, the answer involves understanding the relationship between torque and power delivery in modern powertrains.",
        },
      ])
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Handle client-side mounting and ensure page starts at top
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Prevent auto-scroll on page load and route changes
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Prevent browser scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    // Function to force scroll to top
    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
      const mainElement = document.querySelector('main')
      if (mainElement) {
        mainElement.scrollTop = 0
      }
    }

    // Run immediately
    scrollToTop()

    // Run multiple times to catch any delayed scrolls
    const timeouts = [
      setTimeout(scrollToTop, 0),
      setTimeout(scrollToTop, 10),
      setTimeout(scrollToTop, 50),
      setTimeout(scrollToTop, 100),
      setTimeout(scrollToTop, 200),
    ]

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout))
    }
  }, [pathname]) // Re-run when pathname changes

  // Auto-scroll to bottom when new messages arrive (only in chat sidebar)
  useEffect(() => {
    if (isMounted && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [chatMessages, isMounted])

  return (
    <div className="min-h-screen">
      <Header />
      <BreadcrumbNav />
      <Sidebar />

      <main className="ml-64 pt-28">
        <div className="grid transition-all duration-300 grid-cols-[1fr_400px]">
          <div className="px-12 py-8 relative">
            <div className="max-w-6xl mx-auto">

            {/* Course info */}
            <div className="mb-8 grid grid-cols-1 gap-6">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <Badge
                    variant="outline"
                    className="bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20"
                  >
                    {courseData.level}
                  </Badge>
                  <Badge variant="secondary">{courseData.category}</Badge>
                </div>
                <h1 className="text-2xl font-bold mb-3">{courseData.title}</h1>
                <p className="text-sm text-muted-foreground mb-4">{courseData.description}</p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                  <span>Instructor: {courseData.instructor}</span>
                  <span>•</span>
                  <span>{courseData.duration}</span>
                  <span>•</span>
                  <span>{courseData.lessons} lessons</span>
                </div>
                <div className="flex items-center gap-4">
                  <Button size="lg" className="px-8" onClick={handleEnroll}>
                    Enroll Course
                  </Button>
                  <Button size="lg" variant="outline" className="px-8 bg-transparent" asChild>
                    <a href="/courses">Learn with AI</a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Video section */}
            <div className="mb-8">
              <VideoPlayer title={courseData.title} />
            </div>

            <Card className="mb-8 rounded-[5px]">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 divide-x divide-border/50">
                  {/* Modules */}
                  <div className="flex flex-col">
                    <div className="text-sm font-semibold mb-1">5 modules</div>
                    <div className="text-xs text-muted-foreground">Gain insight into a topic and learn the fundamentals.</div>
                  </div>

                  {/* Rating */}
                  <div className="flex flex-col pl-6">
                    <div className="flex items-center gap-1 text-sm font-semibold mb-1">
                      <span>4.8</span>
                      <Star className="h-4 w-4 fill-primary text-primary" />
                    </div>
                    <div className="text-xs text-muted-foreground">(16872 reviews)</div>
                  </div>

                  {/* Duration */}
                  <div className="flex flex-col pl-6">
                    <div className="text-sm font-semibold mb-1">4 weeks to complete</div>
                    <div className="text-xs text-muted-foreground">at 10 hours a week</div>
                  </div>

                  {/* Schedule */}
                  <div className="flex flex-col pl-6">
                    <div className="text-sm font-semibold mb-1">Flexible schedule</div>
                    <div className="text-xs text-muted-foreground">Learn at your own pace</div>
                  </div>

                  {/* Satisfaction */}
                  <div className="flex flex-col pl-6">
                    <div className="flex items-center gap-1 text-sm font-semibold mb-1">
                      <ThumbsUp className="h-4 w-4 text-primary" />
                      <span>99%</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Most learners liked this course</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="lessons">Lessons</TabsTrigger>
                <TabsTrigger value="resources">Resources</TabsTrigger>
                <TabsTrigger value="vehicles">Vehicle Models</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <Card>
                  <CardHeader>
                    <CardTitle>What You'll Learn</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>Understand the fundamentals of modern powertrain systems and their components</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>
                          Design and analyze hybrid powertrain architectures including series, parallel, and power-split
                          configurations
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>Master electric motor selection, battery sizing, and power electronics integration</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>Apply industry standards and best practices for powertrain development</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="lessons">
                {/* Course description section */}
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-3">
                    There are {courseData.modules.length} modules in this course
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {courseData.description} This comprehensive program will help you develop the skills needed to excel in automotive engineering roles. You'll discover foundational powertrain terminology and gain a deeper understanding of modern vehicle systems, hybrid architectures, and electric powertrain components.
                  </p>
                  <button className="text-sm text-primary hover:underline font-medium">
                    Read more
                  </button>
                </div>

                <Card className="bg-white p-0">
                  <div className="divide-y divide-border/50">
                    {courseData.modules.map((module, index) => {
                    const isExpanded = expandedModules.includes(module.id)
                    const showContent = showModuleContent[module.id] || false
                    
                    const toggleModule = () => {
                      setExpandedModules((prev) =>
                        prev.includes(module.id) ? prev.filter((id) => id !== module.id) : [...prev, module.id]
                      )
                    }
                    
                    const toggleContent = () => {
                      setShowModuleContent((prev) => ({
                        ...prev,
                        [module.id]: !prev[module.id],
                      }))
                    }

                    const calculateTotalDuration = (lessons: any[]) => {
                      return lessons.reduce((total, lesson) => {
                        const match = lesson.duration.match(/(\d+)/)
                        return total + (match ? parseInt(match[1]) : 0)
                      }, 0)
                    }

                    const videoTotal = calculateTotalDuration(module.videoLessons || [])
                    const readingTotal = calculateTotalDuration(module.readingLessons || [])
                    const assignmentTotal = calculateTotalDuration(module.assignmentLessons || [])
                    const pluginTotal = calculateTotalDuration(module.pluginLessons || [])

                    return (
                      <div key={module.id}>
                        {!isExpanded ? (
                          <button
                            onClick={toggleModule}
                            className="w-full flex items-center justify-between p-6 hover:bg-muted/30 transition-colors text-left"
                          >
                            <div>
                              <div className="font-semibold text-lg mb-1">{module.title}</div>
                              <div className="text-sm text-muted-foreground">
                                Module {index + 1} • {module.duration}
                              </div>
                            </div>
                            <ChevronDown className="h-5 w-5 text-muted-foreground" />
                          </button>
                        ) : (
                          <div>
                            <div className="p-6">
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                  <div className="font-semibold text-xl mb-2">{module.title}</div>
                                  <div className="text-sm text-muted-foreground mb-4">
                                    Module {index + 1} • {module.duration}
                                  </div>
                                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                                    {module.description}
                                  </p>
                                </div>
                                <Button variant="ghost" size="sm" onClick={toggleModule} className="text-primary">
                                  Module details
                                  <ChevronUp className="h-4 w-4 ml-1" />
                                </Button>
                              </div>

                              <div className="mb-6">
                                <div className="font-semibold text-sm mb-3">What's included</div>
                                <div className="flex items-center gap-6 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Video className="h-4 w-4 text-muted-foreground" />
                                    <span>{module.videos} videos</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                                    <span>{module.lectures} readings</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
                                    <span>{module.devoirs} assignments</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Puzzle className="h-4 w-4 text-muted-foreground" />
                                    <span>{module.plugins} plugin</span>
                                  </div>
                                </div>
                              </div>

                              <button
                                onClick={toggleContent}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                              >
                                {showContent ? (
                                  <>
                                    Hide info about module content
                                    <ChevronUp className="h-4 w-4" />
                                  </>
                                ) : (
                                  <>
                                    Show info about module content
                                    <ChevronDown className="h-4 w-4" />
                                  </>
                                )}
                              </button>

                              {showContent && (
                                <div className="mt-6 space-y-6">
                                  {module.videoLessons && module.videoLessons.length > 0 && (
                                    <div>
                                      <div className="flex items-center gap-2 mb-3 font-semibold text-sm">
                                        <Video className="h-4 w-4" />
                                        <span>
                                          {module.videoLessons.length} videos • Total {videoTotal} minutes
                                        </span>
                                      </div>
                                      <div className="space-y-2">
                                        {module.videoLessons.map((lesson) => (
                                          <div
                                            key={lesson.id}
                                            className="flex items-center justify-between py-2 text-sm"
                                          >
                                            <div className="flex items-center gap-2">
                                              {lesson.completed ? (
                                                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                                              ) : (
                                                <Circle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                              )}
                                              <span className={lesson.completed ? "text-foreground" : "text-muted-foreground"}>
                                                {lesson.title}
                                              </span>
                                            </div>
                                            <span className="text-muted-foreground">{lesson.duration}</span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {module.readingLessons && module.readingLessons.length > 0 && (
                                    <div>
                                      <div className="flex items-center gap-2 mb-3 font-semibold text-sm">
                                        <BookOpen className="h-4 w-4" />
                                        <span>
                                          {module.readingLessons.length} readings • Total {readingTotal} minutes
                                        </span>
                                      </div>
                                      <div className="space-y-2">
                                        {module.readingLessons.map((lesson) => (
                                          <div
                                            key={lesson.id}
                                            className="flex items-center justify-between py-2 text-sm"
                                          >
                                            <div className="flex items-center gap-2">
                                              {lesson.completed ? (
                                                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                                              ) : (
                                                <Circle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                              )}
                                              <span className={lesson.completed ? "text-foreground" : "text-muted-foreground"}>
                                                {lesson.title}
                                              </span>
                                            </div>
                                            <span className="text-muted-foreground">{lesson.duration}</span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {module.assignmentLessons && module.assignmentLessons.length > 0 && (
                                    <div>
                                      <div className="flex items-center gap-2 mb-3 font-semibold text-sm">
                                        <ClipboardCheck className="h-4 w-4" />
                                        <span>
                                          {module.assignmentLessons.length} assignments • Total {assignmentTotal} minutes
                                        </span>
                                      </div>
                                      <div className="space-y-2">
                                        {module.assignmentLessons.map((lesson) => (
                                          <div
                                            key={lesson.id}
                                            className="flex items-center justify-between py-2 text-sm"
                                          >
                                            <div className="flex items-center gap-2">
                                              {lesson.completed ? (
                                                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                                              ) : (
                                                <Circle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                              )}
                                              <span className={lesson.completed ? "text-foreground" : "text-muted-foreground"}>
                                                {lesson.title}
                                              </span>
                                            </div>
                                            <span className="text-muted-foreground">{lesson.duration}</span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {module.pluginLessons && module.pluginLessons.length > 0 && (
                                    <div>
                                      <div className="flex items-center gap-2 mb-3 font-semibold text-sm">
                                        <Puzzle className="h-4 w-4" />
                                        <span>
                                          {module.pluginLessons.length} plugin • Total {pluginTotal} minutes
                                        </span>
                                      </div>
                                      <div className="space-y-2">
                                        {module.pluginLessons.map((lesson) => (
                                          <div
                                            key={lesson.id}
                                            className="flex items-center justify-between py-2 text-sm"
                                          >
                                            <div className="flex items-center gap-2">
                                              {lesson.completed ? (
                                                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                                              ) : (
                                                <Circle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                              )}
                                              <span className={lesson.completed ? "text-foreground" : "text-muted-foreground"}>
                                                {lesson.title}
                                              </span>
                                            </div>
                                            <span className="text-muted-foreground">{lesson.duration}</span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                    {/* Earn a career certificate section */}
                    <div className="p-6 bg-muted/30">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-[5px] bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Award className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">Earn a career certificate</h3>
                          <p className="text-sm text-muted-foreground">
                            Add this credential to your LinkedIn profile, resume, or CV. Share it on social media and in your performance review.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="resources">
                <Card>
                  <CardHeader>
                    <CardTitle>Downloadable Resources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {courseData.resources.map((resource, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-4 rounded-[5px] border border-border hover:border-primary/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-[5px] bg-primary/10 flex items-center justify-center">
                              <FileText className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{resource.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {resource.type} • {resource.size}
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="vehicles">
                <Card>
                  <CardHeader>
                    <CardTitle>Explore Vehicle Models</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {courseData.vehicleModels.map((vehicle, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-[5px] border border-border hover:border-primary/50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-10 h-10 rounded-[5px] bg-primary/10 flex items-center justify-center">
                                <Car className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-semibold">{vehicle.name}</p>
                                <p className="text-xs text-muted-foreground">{vehicle.type}</p>
                              </div>
                            </div>
                            <Badge
                              variant="outline"
                              className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20"
                            >
                              Available
                            </Badge>
                          </div>
                          <Button size="sm" className="w-full" asChild>
                            <a href={`/vehicles/${vehicle.name.toLowerCase().replace(/\s+/g, "-")}`}>View Details</a>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            </div>
          </div>

          <div className="border-l border-border bg-background flex flex-col sticky top-28 h-[calc(100vh-7rem)]">
            {/* Header */}
            <div className="bg-primary text-primary-foreground px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <Image
                  src="/auto.png"
                  alt="Auto Assistant"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain shrink-0"
                />
                <div>
                  <h3 className="font-semibold text-sm">Auto Assistance</h3>
                  <p className="text-xs text-primary-foreground/80 flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-300 rounded-full"></span>
                    Online
                  </p>
                </div>
              </div>
            </div>

            {/* Messages Area - Scrollable */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0 bg-muted/30">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2.5 ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-background border border-border text-foreground rounded-bl-sm shadow-sm"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar - Fixed at Bottom */}
            <div className="bg-background border-t border-border px-4 py-3 shrink-0">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask about the video..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 text-sm"
                />
                <Button
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={!chatMessage.trim()}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Press Enter to send, Shift+Enter for new line
              </p>
            </div>
          </div>
        </div>
      </main>

    </div>
  )
}
