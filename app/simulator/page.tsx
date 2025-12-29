"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { CarSimulator } from "@/components/car-simulator"

export default function SimulatorPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="ml-64 pt-16">
        <CarSimulator />
      </main>
    </div>
  )
}

