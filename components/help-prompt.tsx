"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function HelpPrompt() {
  return (
    <div className="bg-gray-100 rounded-lg p-4 flex items-center gap-4">
      {/* Bot Icon - using auto.png */}
      <div className="w-12 h-12 flex items-center justify-center shrink-0">
        <Image 
          src="/auto.png" 
          alt="AI Assistant" 
          width={48} 
          height={48}
          className="w-12 h-12 object-contain"
        />
      </div>
      
      {/* Text and Link */}
      <div className="flex-1">
        <p className="text-sm text-gray-700">
          Need help? Learn automotive engineering from basics to advanced systems with personalized course recommendations.{" "}
          <Link href="#" className="text-blue-600 hover:underline font-medium inline-flex items-center gap-1">
            start chat
            <ArrowRight className="h-4 w-4 text-blue-600" />
          </Link>
        </p>
      </div>
    </div>
  )
}

