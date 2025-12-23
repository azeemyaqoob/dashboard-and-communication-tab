"use client"

import type React from "react"
import { useState, useEffect } from "react"

interface Communication {
  id: string
  date: string
  patientName: string
  schoolYear: string
  currentDentist: string
  language: string
  dateCalled: string
  dateEmailed: string
  referralType: string
  notes: string
  createdBy: string
  createdAt: string
}

const CommunicationTab = () => {
  const [communications, setCommunications] = useState<Communication[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    patientName: "",
    schoolYear: "",
    currentDentist: "",
    language: "",
    dateCalled: "",
    dateEmailed: "",
    referralType: "TU0",
    notes: "",
    createdBy: "",
  })

  const referralTypes = [
    { value: "TU0", label: "TU0" },
    { value: "TU1", label: "TU1" },
    { value: "TU2", label: "TU2" },
    { value: "TU3", label: "TU3" },
  ]

  useEffect(() => {
    const saved = localStorage.getItem("communications")
    if (saved) {
      setCommunications(JSON.parse(saved))
    }
  }, [])

  const saveCommunications = (newCommunications: Communication[]) => {
    setCommunications(newCommunications)
    localStorage.setItem("communications", JSON.stringify(newCommunications))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      saveCommunications(communications.map((c) => (c.id === editingId ? { ...c, ...formData } : c)))
      setEditingId(null)
    } else {
      const newCommunication: Communication = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
      }
      saveCommunications([...communications, newCommunication])
    }
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split("T")[0],
      patientName: "",
      schoolYear: "",
      currentDentist: "",
      language: "",
      dateCalled: "",
      dateEmailed: "",
      referralType: "TU0",
      notes: "",
      createdBy: "",
    })
    setShowForm(false)
  }

  const handleEdit = (comm: Communication) => {
    setFormData({
      date: comm.date,
      patientName: comm.patientName,
      schoolYear: comm.schoolYear,
      currentDentist: comm.currentDentist,
      language: comm.language,
      dateCalled: comm.dateCalled,
      dateEmailed: comm.dateEmailed,
      referralType: comm.referralType,
      notes: comm.notes,
      createdBy: comm.createdBy,
    })
    setEditingId(comm.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    saveCommunications(communications.filter((c) => c.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Add/Edit Form */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-slate-200 flex flex-row items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Patient Interaction Details</h2>
          <button
            onClick={() => {
              if (showForm) {
                resetForm()
              } else {
                setShowForm(true)
              }
            }}
            className="bg-pink-400 hover:bg-pink-500 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
          >
            {showForm ? "Cancel" : "Add New Record"}
          </button>
        </div>

        {showForm && (
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Patient's Name</label>
                  <input
                    type="text"
                    value={formData.patientName}
                    onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">School Year</label>
                  <input
                    type="text"
                    value={formData.schoolYear}
                    onChange={(e) => setFormData({ ...formData, schoolYear: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Current Dentist</label>
                  <input
                    type="text"
                    value={formData.currentDentist}
                    onChange={(e) => setFormData({ ...formData, currentDentist: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Language</label>
                  <input
                    type="text"
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date Called</label>
                  <input
                    type="date"
                    value={formData.dateCalled}
                    onChange={(e) => setFormData({ ...formData, dateCalled: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date Emailed</label>
                  <input
                    type="date"
                    value={formData.dateEmailed}
                    onChange={(e) => setFormData({ ...formData, dateEmailed: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Referral Type</label>
                  <select
                    value={formData.referralType}
                    onChange={(e) => setFormData({ ...formData, referralType: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  >
                    {referralTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Created By</label>
                  <input
                    type="text"
                    value={formData.createdBy}
                    onChange={(e) => setFormData({ ...formData, createdBy: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
                  rows={4}
                  placeholder="Additional notes about patient interaction"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors font-medium text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-pink-400 hover:bg-pink-500 text-white rounded-lg transition-colors font-medium text-sm"
                >
                  {editingId ? "Update Record" : "Save Record"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Communications Table */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Patient Interactions</h2>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Date</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Patient Name</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">School Year</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Dentist</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Referral Type</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Created By</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {communications.length === 0 ? (
                <tr>
                  <td className="px-4 py-6 text-center text-slate-500 text-sm" colSpan={7}>
                    No patient interactions recorded yet
                  </td>
                </tr>
              ) : (
                communications.map((comm) => (
                  <tr key={comm.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 text-slate-900">{comm.date}</td>
                    <td className="px-4 py-3 text-slate-900 font-medium">{comm.patientName}</td>
                    <td className="px-4 py-3 text-slate-700">{comm.schoolYear}</td>
                    <td className="px-4 py-3 text-slate-700">{comm.currentDentist || "-"}</td>
                    <td className="px-4 py-3">
                      <span className="inline-block bg-pink-100 text-pink-700 px-2.5 py-0.5 rounded-full text-xs font-medium">
                        {comm.referralType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{comm.createdBy}</td>
                    <td className="px-4 py-3 space-x-2">
                      <button
                        onClick={() => handleEdit(comm)}
                        className="px-3 py-1 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 transition-colors text-xs font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(comm.id)}
                        className="px-3 py-1 border border-slate-300 rounded text-red-600 hover:bg-red-50 transition-colors text-xs font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default CommunicationTab
