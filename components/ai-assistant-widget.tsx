"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, Send, X, Maximize2 } from "lucide-react"

export function AIAssistantWidget() {
  const pathname = usePathname()
  
  // All hooks must be called before any conditional returns
  const [isOpen, setIsOpen] = useState(false)
  const [showBubble, setShowBubble] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm your AI assistant. Ask me anything about this course or vehicle.",
    },
  ])
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null)
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([])
  const [showVoiceSelector, setShowVoiceSelector] = useState(false)
  const [displayedText, setDisplayedText] = useState("")
  const [isWelcomeActive, setIsWelcomeActive] = useState(true)
  const [hasShownWelcomeSpeech, setHasShownWelcomeSpeech] = useState(false)
  const [speechTriggered, setSpeechTriggered] = useState(false)

  // Check if welcome screen is showing (hide widget during welcome)
  useEffect(() => {
    if (pathname !== "/dashboard") {
      setIsWelcomeActive(false)
      return
    }
    
    // ALWAYS start with widget hidden on dashboard
    // Widget must stay completely hidden during welcome AND transition
    setIsWelcomeActive(true)
    setHasShownWelcomeSpeech(true) // Start as true to prevent any speech
    setSpeechTriggered(false)
    
    // Check if this is a return visit (welcome already completed in previous session)
    const hasSeenWelcome = sessionStorage.getItem("hasSeenDashboardWelcome")
    if (hasSeenWelcome) {
      // Welcome was completed before - widget can appear after brief check
      // But wait to ensure no welcome screen is showing
      const returnVisitTimer = setTimeout(() => {
        setIsWelcomeActive(false)
        setHasShownWelcomeSpeech(true) // Never speak on return visits
      }, 100) // Very short delay just to ensure state is set
      
      return () => {
        clearTimeout(returnVisitTimer)
      }
    } else {
      // First visit - welcome screen is showing
      // Widget must stay COMPLETELY HIDDEN until welcomeComplete fires AND transition completes
      const handleWelcomeComplete = () => {
        // Immediately mark that welcome speech happened - widget should NEVER speak
        setHasShownWelcomeSpeech(true)
        setSpeechTriggered(false)
        
        // Wait for transition to complete (1000ms transition + 500ms buffer)
        // This ensures center robot is completely gone before bottom-right robot appears
        setTimeout(() => {
          setIsWelcomeActive(false)
        }, 1500) // Wait for transition animation (1000ms) + buffer (500ms)
      }
      
      window.addEventListener('welcomeComplete', handleWelcomeComplete)
      
      return () => {
        window.removeEventListener('welcomeComplete', handleWelcomeComplete)
      }
    }
  }, [pathname])
  
  // Ensure widget NEVER speaks - welcome screen handles all speech
  useEffect(() => {
    if (pathname === "/dashboard") {
      // Always mark speech as shown - widget should NEVER speak
      // Welcome screen already handles all speech
      setHasShownWelcomeSpeech(true)
      setSpeechTriggered(false)
    }
  }, [pathname])

  // Get available voices and select a cute/friendly one
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const voices = speechSynthesis.getVoices()
        
        if (voices.length === 0) return
        
        // Check if user has saved a voice preference first
        let selectedVoice = null
        if (typeof window !== 'undefined') {
          const savedVoiceName = localStorage.getItem('autoAssistantVoice')
          if (savedVoiceName) {
            selectedVoice = voices.find(v => v.name === savedVoiceName)
          }
        }
        
        // If no saved preference, prioritize Microsoft Emily Online (Natural) - English (Ireland)
        if (!selectedVoice) {
          selectedVoice = voices.find(voice => 
            voice.name === 'Microsoft Emily Online (Natural) - English (Ireland)' ||
            voice.name.includes('Microsoft Emily Online (Natural)') ||
            (voice.name.includes('Emily') && voice.name.includes('Online') && voice.name.includes('Ireland'))
          )
        }
        
        // Priority list of cute/friendly voices (female voices) as fallback
        if (!selectedVoice) {
          const preferredVoices = [
            'Samantha',      // macOS - very friendly
            'Zira',          // Windows - female
            'Karen',         // Australian - friendly
            'Susan',         // UK - friendly
            'Hazel',         // UK - friendly
            'Victoria',      // macOS
            'Fiona',         // macOS
            'Tessa',         // South African
          ]
          
          selectedVoice = voices.find(voice => 
            preferredVoices.some(pref => voice.name.includes(pref))
          )
        }
        
        // If not found, try to find any female voice
        if (!selectedVoice) {
          selectedVoice = voices.find(voice => {
            const name = voice.name.toLowerCase()
            return name.includes('female') || 
                   name.includes('woman') ||
                   name.includes('girl')
          })
        }
        
        // If still not found, use default English voice
        if (!selectedVoice) {
          selectedVoice = voices.find(v => v.lang.startsWith('en') && v.default) ||
                         voices.find(v => v.lang.startsWith('en')) ||
                         voices.find(v => v.default) ||
                         voices[0]
        }
        
        setSelectedVoice(selectedVoice)
        setAvailableVoices(voices)
      }
      
      // Load voices immediately
      loadVoices()
      
      // Some browsers need this event
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices
      }
      
      // Fallback: try again after a short delay
      const timeout = setTimeout(loadVoices, 100)
      return () => clearTimeout(timeout)
    }
  }, [])

  const previewVoice = (voice: SpeechSynthesisVoice) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance("Hi, I'm Auto!")
      utterance.voice = voice
      utterance.rate = 0.9
      utterance.pitch = 1.15
      utterance.volume = 0.9
      speechSynthesis.speak(utterance)
    }
  }

  const handleVoiceChange = (voiceName: string) => {
    const voice = availableVoices.find(v => v.name === voiceName)
    if (voice) {
      setSelectedVoice(voice)
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('autoAssistantVoice', voiceName)
      }
      // Preview the new voice after a short delay
      setTimeout(() => {
        previewVoice(voice)
      }, 100)
    }
  }

  // Widget should NEVER speak - welcome screen handles ALL speech
  // This effect ensures widget stays silent and cancels any speech
  useEffect(() => {
    // Widget should NEVER speak - always hide bubble and never trigger speech
    setShowBubble(false)
    setDisplayedText("")
    setHasShownWelcomeSpeech(true) // Always mark as shown to prevent speech
    setSpeechTriggered(false)
    
    // Cancel any ongoing speech immediately
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speechSynthesis.cancel()
    }
    
    // Cleanup: cancel any speech when component unmounts or dependencies change
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        speechSynthesis.cancel()
      }
      setShowBubble(false)
      setDisplayedText("")
    }
  }, [pathname, isWelcomeActive])

  const handleSend = () => {
    if (!message.trim()) return

    setMessages([...messages, { role: "user", content: message }])
    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "That's a great question! Based on the course material, the answer involves understanding the relationship between torque and power delivery in modern powertrains.",
        },
      ])
    }, 1000)
    setMessage("")
  }

  // Conditional returns AFTER all hooks are declared
  // Don't show on course detail pages (they have their own sidebar chat)
  if (pathname?.startsWith("/courses/") && pathname !== "/courses") {
    return null
  }
  
  // Don't show widget if welcome screen is active (must be completely hidden)
  // STRICT CHECK: Only show widget on dashboard if isWelcomeActive is explicitly false
  // This ensures widget never appears during welcome screen OR transition
  if (pathname === "/dashboard") {
    // Always hide if welcome is active (default state is true, so widget starts hidden)
    // This includes during the entire transition period when center robot is moving
    if (isWelcomeActive === true) {
      return null
    }
    // The dashboard already controls rendering with {showContent && !isTransitioning}
    // So if widget reaches here, dashboard confirmed welcome is done and transition completed
  }

  if (!isOpen) {
    return (
      <div 
        className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
        style={{
          // Completely hide widget during welcome and transition
          display: isWelcomeActive ? 'none' : 'flex',
          opacity: isWelcomeActive ? 0 : 1,
          visibility: isWelcomeActive ? 'hidden' : 'visible',
          pointerEvents: isWelcomeActive ? 'none' : 'auto',
        }}
      >
        {/* Speech Bubble with smooth animation and progressive text */}
        {showBubble && (
          <div 
            className="bg-white border border-border rounded-lg shadow-lg px-4 py-2.5 relative mb-1 animate-in fade-in slide-in-from-top-2 duration-500 max-w-xs"
            style={{
              animation: 'bubbleAppear 0.5s ease-out',
            }}
          >
            <p className="text-sm text-foreground font-medium leading-relaxed">
              {displayedText || "Hi! I'm Auto."}
              {displayedText && displayedText.length > 0 && (
                <span className="inline-block w-1 h-4 bg-primary ml-0.5 animate-pulse" />
              )}
            </p>
            {/* Speech bubble tail pointing down */}
            <div className="absolute -bottom-2 right-8">
              <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-white"></div>
              <div className="absolute -top-[1px] -left-[1px] w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-border"></div>
            </div>
          </div>
        )}
        
        {/* Robot Button */}
        <button
          onClick={() => {
            setIsOpen(true)
            setShowBubble(false) // Hide bubble when opening chat
          }}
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
      </div>
    )
  }

  return (
    <div 
      className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl z-50 border border-border flex flex-col overflow-hidden"
      style={{
        // Completely hide widget during welcome and transition
        display: isWelcomeActive ? 'none' : 'flex',
        opacity: isWelcomeActive ? 0 : 1,
        visibility: isWelcomeActive ? 'hidden' : 'visible',
        pointerEvents: isWelcomeActive ? 'none' : 'auto',
      }}
    >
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
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages Area - Scrollable */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-background">
        {messages.map((msg, idx) => (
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
        <div className="flex gap-2 mb-2">
          <Input
            placeholder="Ask a question..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            className="flex-1 text-sm"
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!message.trim()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
