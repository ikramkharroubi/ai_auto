"use client"

import { useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { TodaysGoals } from "@/components/todays-goals"
import { WeeklyActivity } from "@/components/weekly-activity"
import { CourseTimeline } from "@/components/course-timeline"
import { ContinueLearning } from "@/components/continue-learning"
import { CareerCard } from "@/components/career-card"
import { HelpPrompt } from "@/components/help-prompt"
import { Card, CardContent } from "@/components/ui/card"
import {
  BookOpen,
  Car,
  Cpu,
  Award,
  Brain,
  TrendingUp,
  Activity,
  ChevronRight,
  Database,
  Database as DatabaseIcon,
  Monitor,
  Smartphone,
  Calculator,
  ChevronRight as ArrowRight,
  Cog,
  Wrench,
  Gauge,
  Zap,
  Send,
  X,
} from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const [showWelcome, setShowWelcome] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const [displayedText, setDisplayedText] = useState("")
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [hasPlayedSpeech, setHasPlayedSpeech] = useState(false)
  const speechPlayedRef = useRef(false) // Use ref to track speech across re-renders
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessage, setChatMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm Auto. How can I help you today?",
    },
  ])

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem("authenticated")
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    // Check if this is the first visit to dashboard (after login)
    const hasSeenWelcome = sessionStorage.getItem("hasSeenDashboardWelcome")
    if (!hasSeenWelcome) {
      // Show welcome screen with robot
      setShowWelcome(true)
      // Mark as seen for this session
      sessionStorage.setItem("hasSeenDashboardWelcome", "true")
    } else {
      // Skip welcome, show content directly
      setShowContent(true)
    }
  }, [router])

  // Load voices and play greeting when welcome is shown - ONLY ONCE
  useEffect(() => {
    if (!showWelcome || speechPlayedRef.current) return

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      // Cancel any existing speech first - ALWAYS
      speechSynthesis.cancel()
      
      const playSpeech = (voice: SpeechSynthesisVoice) => {
        // Check ref - don't play if already triggered
        if (speechPlayedRef.current) {
          speechSynthesis.cancel()
          return
        }
        
        // Mark as playing BEFORE starting (prevents multiple triggers)
        speechPlayedRef.current = true
        setHasPlayedSpeech(true)
        
        setTimeout(() => {
          const phrases = [
            "Hi! I'm Auto.",
            "Welcome to your automotive learning platform!",
            "I'm here to help you explore and learn.",
            "Let's get started!"
          ]
          
          const fullMessage = phrases.join(" ")
          const utterance = new SpeechSynthesisUtterance(fullMessage)
          utterance.voice = voice
          utterance.rate = 1.1
          utterance.pitch = 1.0
          utterance.volume = 0.9

          const phraseTimings = [
            { text: "Hi! I'm Auto.", delay: 0 },
            { text: "Welcome to your automotive learning platform!", delay: 2500 },
            { text: "I'm here to help you explore and learn.", delay: 6500 },
            { text: "Let's get started!", delay: 10000 }
          ]

          utterance.onstart = () => {
            setDisplayedText(phraseTimings[0].text)
          }

          utterance.onend = () => {
            // Make sure speech doesn't repeat when it ends - ref already set
            speechSynthesis.cancel() // Cancel any queued speech
            
            setTimeout(() => {
              // Start transition animation
              setIsTransitioning(true)
              setDisplayedText("")
              
              // After transition animation completes, hide welcome and show content
              setTimeout(() => {
                setShowWelcome(false)
                setShowContent(true)
                setIsTransitioning(false)
                // Notify that welcome is complete
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new Event('welcomeComplete'))
                }
              }, 1000) // Match transition duration
            }, 500)
          }

          phraseTimings.slice(1).forEach(({ text, delay }) => {
            setTimeout(() => {
              setDisplayedText(text)
            }, delay)
          })

          speechSynthesis.speak(utterance)
        }, 800) // Wait for robot animation to appear
      }
      
      const loadVoices = () => {
        // Don't load voices if speech already played (check ref)
        if (speechPlayedRef.current) {
          return
        }
        
        const voices = speechSynthesis.getVoices()
        if (voices.length === 0) return

        // Try to find Microsoft Emily Online (Natural) - English (Ireland)
        let voice = voices.find(v => 
          v.name === 'Microsoft Emily Online (Natural) - English (Ireland)' ||
          v.name.includes('Microsoft Emily Online (Natural)') ||
          (v.name.includes('Emily') && v.name.includes('Online') && v.name.includes('Ireland'))
        )

        // Fallback to friendly voices
        if (!voice) {
          const preferredVoices = ['Samantha', 'Zira', 'Karen', 'Susan', 'Hazel', 'Victoria', 'Fiona', 'Tessa']
          voice = voices.find(v => preferredVoices.some(pref => v.name.includes(pref)))
        }

        // Fallback to any female voice
        if (!voice) {
          voice = voices.find(v => {
            const name = v.name.toLowerCase()
            return name.includes('female') || name.includes('woman') || name.includes('girl')
          })
        }

        // Final fallback
        if (!voice) {
          voice = voices.find(v => v.lang.startsWith('en') && v.default) ||
                 voices.find(v => v.lang.startsWith('en')) ||
                 voices.find(v => v.default) ||
                 voices[0]
        }

        if (voice) {
          setSelectedVoice(voice)
          // Only play speech if not already played (check ref)
          if (!speechPlayedRef.current) {
            playSpeech(voice)
          }
        }
      }

      loadVoices()
      
      // Set up onvoiceschanged handler - but check ref before playing
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => {
          // Only load voices if speech hasn't been played (check ref)
          if (!speechPlayedRef.current) {
            loadVoices()
          }
        }
      }
      
      return () => {
        // Always cancel speech on cleanup
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          speechSynthesis.cancel()
        }
      }
    }
  }, [showWelcome])

  const dashboardCards = [
    {
      title: "Courses & Learning Paths",
      description: "Access structured automotive engineering courses with AI-guided learning paths",
      icon: BookOpen,
      href: "/courses",
      stats: "42 Active Courses",
    },
    {
      title: "Vehicle Knowledge Base",
      description: "Explore detailed specifications and technical data for hundreds of vehicles",
      icon: Car,
      href: "/vehicles",
      stats: "200+ Vehicles",
    },
    {
      title: "Interactive Simulations",
      description: "Experience immersive 3D simulations of engines, ECUs, ADAS systems, and more",
      icon: Cpu,
      href: "/simulations",
      stats: "12 Simulations",
    },
    {
      title: "Certifications & Progress",
      description: "Track your learning journey and earn industry-recognized certifications",
      icon: Award,
      href: "/certifications",
      stats: "8 Available",
    },
  ]

  const todaysGoals = [
    { id: "1", text: "Complete any 3 learning items", progress: "0/3", completed: false },
    { id: "2", text: "Complete a practice item", completed: false },
    { id: "3", text: "Complete a graded assessment", completed: false },
  ]


  const careers = [
    {
      id: "1",
      title: "Automotive Engineer",
      description: "An Automotive Engineer designs and develops vehicle systems, powertrains, and chassis components...",
      icon: Car,
      count: 0,
      personImage: "/automotive-electronics-circuit-board.jpg",
    },
    {
      id: "2",
      title: "Powertrain Engineer",
      description: "A Powertrain Engineer specializes in engine, transmission, and drivetrain systems for vehicles...",
      icon: Cog,
      count: 0,
      personImage: "/modern-engine-powertrain-system.jpg",
    },
    {
      id: "3",
      title: "ADAS Systems Engineer",
      description: "An ADAS Systems Engineer develops advanced driver assistance systems, sensors, and autonomous features...",
      icon: Cpu,
      count: 0,
      personImage: "/adas-sensors-on-modern-car.jpg",
    },
    {
      id: "4",
      title: "Vehicle Dynamics Engineer",
      description: "A Vehicle Dynamics Engineer optimizes handling, suspension, and steering systems for performance...",
      icon: Gauge,
      count: 0,
      personImage: "/electric-vehicle-platform-chassis.jpg",
    },
  ]

  const quickStats = [
    { label: "Learning Hours", value: "24.5h", icon: Activity, trend: "+12%" },
    { label: "Courses Completed", value: "8", icon: BookOpen, trend: "+2" },
    { label: "Current Streak", value: "7 days", icon: TrendingUp, trend: "Active" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Welcome Screen - Centered Robot - ONLY when showWelcome is true and NOT transitioning */}
      {showWelcome && !isTransitioning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Blurred Dashboard Background */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-md"></div>
          
          {/* Skip Button */}
          <button
            onClick={() => {
              if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                speechSynthesis.cancel()
              }
              // Immediately hide bubble and start transition
              setDisplayedText("")
              setIsTransitioning(true)
              setShowWelcome(false) // Hide welcome immediately
              setTimeout(() => {
                setShowContent(true)
                setIsTransitioning(false)
                // Notify that welcome is complete
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new Event('welcomeComplete'))
                }
              }, 1000)
            }}
            className="absolute top-6 right-6 z-20 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground bg-background/80 backdrop-blur-sm border border-border/50 rounded-lg hover:bg-background transition-all duration-200"
          >
            Skip
          </button>
          
          {/* Centered Robot with Greeting */}
          <div 
            className="z-10 flex flex-col items-center gap-6 relative scale-100"
            style={{
              animation: 'zoomIn 0.7s ease-out',
            }}
          >
            {/* Speech Bubble - Only show when welcome is active */}
            {displayedText && showWelcome && !isTransitioning && (
              <div 
                className="bg-white border border-border rounded-lg shadow-lg px-6 py-4 relative max-w-md transition-opacity duration-500"
                style={{
                  animation: 'bubbleAppear 0.5s ease-out',
                }}
              >
                <p className="text-base text-foreground font-medium leading-relaxed text-center">
                  {displayedText}
                  {displayedText && displayedText.length > 0 && (
                    <span className="inline-block w-1 h-5 bg-primary ml-1 animate-pulse" />
                  )}
                </p>
                {/* Speech bubble tail pointing down */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-t-[10px] border-l-transparent border-r-transparent border-t-white"></div>
                  <div className="absolute -top-[1px] -left-[1px] w-0 h-0 border-l-[8px] border-r-[8px] border-t-[10px] border-l-transparent border-r-transparent border-t-border"></div>
                </div>
              </div>
            )}
            
            {/* Centered Robot */}
            <div
              style={{
                animation: 'robotFloat 2s ease-in-out infinite',
              }}
            >
              <Image
                src="/auto.png"
                alt="Auto Assistant"
                width={120}
                height={120}
                className="w-[120px] h-[120px] object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}

      {/* Chat Robot Button - Appears after welcome completes, no speech, no bubble */}
      {showContent && !showWelcome && (
        <div className="fixed bottom-6 right-6 z-50">
          {!isChatOpen ? (
            <button
              onClick={() => setIsChatOpen(true)}
              className="cursor-pointer p-0 bg-transparent hover:scale-110 transition-transform"
              style={{
                animation: 'robotFloat 2s ease-in-out infinite',
              }}
            >
              <Image
                src="/auto.png"
                alt="AI Assistant"
                width={70}
                height={70}
                className="w-20 h-20 object-contain drop-shadow-lg"
              />
            </button>
          ) : (
            <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl z-50 border border-border flex flex-col overflow-hidden">
              {/* Header */}
              <div className="bg-primary text-primary-foreground px-4 py-3 shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/auto.png"
                      alt="Auto Assistant"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                    <h3 className="font-semibold text-sm">Auto Assistance</h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsChatOpen(false)}
                    className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* Messages Area - Scrollable */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-background">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg px-3 py-2 ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "bg-muted text-foreground rounded-bl-sm"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area - Fixed at Bottom */}
              <div className="border-t border-border bg-background px-4 py-3 shrink-0">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask a question..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        if (chatMessage.trim()) {
                          setChatMessages([...chatMessages, { role: "user", content: chatMessage }])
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
                          setChatMessage("")
                        }
                      }
                    }}
                    className="flex-1 text-sm"
                  />
                  <Button
                    size="icon"
                    onClick={() => {
                      if (chatMessage.trim()) {
                        setChatMessages([...chatMessages, { role: "user", content: chatMessage }])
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
                        setChatMessage("")
                      }
                    }}
                    disabled={!chatMessage.trim()}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Dashboard Content - Blurred when welcome is showing */}
      <main className={`container mx-auto px-4 pt-24 pb-8 transition-all duration-1000 ${showWelcome ? 'opacity-30 blur-md pointer-events-none' : 'opacity-100 blur-0'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-8">
          {/* Left Column - 25% */}
          <div className="space-y-6">
            {/* Welcome Section */}
            <div>
              <h1 className="text-2xl font-bold mb-4">Welcome, Kharou!</h1>
              <Button variant="outline" className="w-full h-10 border-2 border-blue-500 rounded-[5px] hover:bg-blue-50 hover:text-foreground active:bg-blue-500 active:text-white focus-visible:bg-blue-500 focus-visible:text-white focus-visible:outline-none transition-colors" size="sm">
                <Brain className="h-4 w-4" />
                learning with AI Assistance
              </Button>
            </div>

            {/* Today's Goals and Weekly Activity Card */}
            <Card className="bg-white">
              <CardContent className="px-6 py-6">
                {/* Today's Goals */}
                <TodaysGoals goals={todaysGoals} />

                {/* Separator */}
                <div className="border-t border-border/50 my-6"></div>

                {/* Weekly Activity */}
                <WeeklyActivity itemsCompleted={0} minutesLearned={19} />
              </CardContent>
            </Card>

            {/* Course Timeline */}
            <CourseTimeline />
          </div>

          {/* Right Column - 70% */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card border border-border/50 rounded-xl p-5 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <stat.icon className="h-8 w-8 text-primary" />
                    <span className="text-xs text-emerald-600 font-medium">{stat.trend}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Learning */}
            <ContinueLearning />

            {/* Help Prompt */}
            <HelpPrompt />

            {/* Main Dashboard Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {dashboardCards.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group rounded-xl border bg-card p-4 hover:shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 ease-in-out"
                  style={{ borderColor: '#dae1ed' }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#bfdbfe'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#dae1ed'}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="rounded-lg bg-[#f5f6f8] p-2">
                      <card.icon className="h-5 w-5 text-[#979fb6] group-hover:text-[#979fb6]" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>

                  <h3 className="text-base font-semibold mb-1.5">{card.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{card.description}</p>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Database className="h-3 w-3" />
                    <span>{card.stats}</span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Explore Careers */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Explore careers</h2>
                <Link href="#" className="text-sm text-primary hover:underline font-medium flex items-center gap-1">
                  View all
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {careers.map((career) => (
                  <CareerCard
                    key={career.id}
                    title={career.title}
                    description={career.description}
                    icon={career.icon}
                    count={career.count}
                    personImage={career.personImage}
                  />
                ))}
              </div>
              <div className="mt-4">
                <Button variant="outline" size="sm" className="w-full">
                  Show 1 more
                </Button>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Robot stays in bottom-right after transition - no separate widget */}
    </div>
  )
}
