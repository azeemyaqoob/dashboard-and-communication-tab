"use client"

import type React from "react"
import { useState, useEffect } from "react"

interface Appointment {
  id: string
  date: string
  time: string
  title: string
  color: string
  description?: string
}

const Calendar = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    time: "09:00",
    title: "",
    color: "#ff6b9d",
    description: "",
  })

  const colors = [
    { name: "Pink", value: "#ff6b9d" },
    { name: "Blue", value: "#00bcd4" },
    { name: "Green", value: "#4caf50" },
    { name: "Orange", value: "#ff9800" },
    { name: "Purple", value: "#9c27b0" },
  ]

  useEffect(() => {
    const saved = localStorage.getItem("appointments")
    if (saved) {
      setAppointments(JSON.parse(saved))
    }
  }, [])

  const saveAppointments = (newAppointments: Appointment[]) => {
    setAppointments(newAppointments)
    localStorage.setItem("appointments", JSON.stringify(newAppointments))
  }

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault()
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      ...formData,
    }
    saveAppointments([...appointments, newAppointment])
    setFormData({
      date: new Date().toISOString().split("T")[0],
      time: "09:00",
      title: "",
      color: "#ff6b9d",
      description: "",
    })
    setShowForm(false)
  }

  const handleDeleteAppointment = (id: string) => {
    saveAppointments(appointments.filter((a) => a.id !== id))
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const monthDays = getDaysInMonth(currentMonth)
  const firstDay = getFirstDayOfMonth(currentMonth)
  const days = Array.from({ length: monthDays }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i)

  const monthYear = currentMonth.toLocaleString("default", { month: "long", year: "numeric" })

  const appointmentsForDay = (day: number) => {
    const dateStr = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toISOString().split("T")[0]
    return appointments.filter((a) => a.date === dateStr)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar Grid */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg shadow-sm">
          {/* Header */}
          <div className="p-6 border-b border-slate-200 flex flex-row items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">{monthYear}</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                className="px-3 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-slate-700"
              >
                ←
              </button>
              <button
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                className="px-3 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-slate-700"
              >
                →
              </button>
            </div>
          </div>

          {/* Calendar Content */}
          <div className="p-6">
            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center font-semibold text-slate-600 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-2">
              {emptyDays.map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square"></div>
              ))}
              {days.map((day) => {
                const dayAppointments = appointmentsForDay(day)
                return (
                  <div
                    key={day}
                    className="aspect-square border border-slate-200 rounded-lg p-2 hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <div className="font-semibold text-slate-900 mb-1">{day}</div>
                    <div className="space-y-1">
                      {dayAppointments.slice(0, 2).map((apt) => (
                        <div
                          key={apt.id}
                          className="text-xs text-white rounded px-1.5 py-0.5 truncate"
                          style={{ backgroundColor: apt.color }}
                        >
                          {apt.title}
                        </div>
                      ))}
                      {dayAppointments.length > 2 && (
                        <div className="text-xs text-slate-500">+{dayAppointments.length - 2} more</div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Add Appointment Card */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-base font-semibold text-slate-900">Add Appointment</h3>
          </div>
          <div className="p-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="w-full bg-pink-400 hover:bg-pink-500 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              {showForm ? "Cancel" : "New Event"}
            </button>

            {showForm && (
              <form onSubmit={handleAddAppointment} className="mt-4 space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Event Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter event title"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Color</label>
                  <div className="flex gap-2">
                    {colors.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, color: color.value })}
                        className={`w-8 h-8 rounded-lg border-2 ${
                          formData.color === color.value ? "border-slate-900" : "border-transparent"
                        }`}
                        style={{ backgroundColor: color.value }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Optional notes"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none text-sm"
                    rows={3}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-pink-400 hover:bg-pink-500 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Create Event
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-base font-semibold text-slate-900">Upcoming Events</h3>
          </div>
          <div className="p-6 max-h-96 overflow-y-auto space-y-3">
            {appointments
              .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())
              .slice(0, 10)
              .map((apt) => (
                <div key={apt.id} className="p-3 border-l-4 rounded-sm bg-slate-50" style={{ borderColor: apt.color }}>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 text-sm">{apt.title}</p>
                      <p className="text-xs text-slate-500">
                        {new Date(`${apt.date}T${apt.time}`).toLocaleDateString()} at {apt.time}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteAppointment(apt.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            {appointments.length === 0 && (
              <p className="text-center text-slate-500 text-sm py-4">No events scheduled</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calendar
