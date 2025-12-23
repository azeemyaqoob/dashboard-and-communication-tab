"use client"

import { useState, useEffect } from "react"
import Dashboard from "@/components/dashboard"
import Calendar from "@/components/calendar"
import CommunicationTab from "@/components/communication-tab"

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-pink-400 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 flex gap-8">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`py-4 px-2 font-medium transition-colors border-b-2 ${
              activeTab === "dashboard"
                ? "border-pink-400 text-pink-400"
                : "border-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("calendar")}
            className={`py-4 px-2 font-medium transition-colors border-b-2 ${
              activeTab === "calendar"
                ? "border-pink-400 text-pink-400"
                : "border-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            Calendar
          </button>
          <button
            onClick={() => setActiveTab("communication")}
            className={`py-4 px-2 font-medium transition-colors border-b-2 ${
              activeTab === "communication"
                ? "border-pink-400 text-pink-400"
                : "border-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            Communication
          </button>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "calendar" && <Calendar />}
        {activeTab === "communication" && <CommunicationTab />}
      </main>
    </div>
  )
}
