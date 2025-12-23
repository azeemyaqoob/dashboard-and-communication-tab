"use client"

import { useEffect, useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface DashboardData {
  activeStudents: number
  activeSchools: number
}

interface SchoolStats {
  school: string
  students: number
  sealant: number
  fluoride: number
  prophy: number
  thirdGrade: number
}

const Dashboard = () => {
  const [data, setData] = useState<DashboardData>({ activeStudents: 0, activeSchools: 0 })
  const [schoolStats, setSchoolStats] = useState<SchoolStats[]>([])

  useEffect(() => {
    // Load data from localStorage
    const communications = JSON.parse(localStorage.getItem("communications") || "[]")

    const uniqueStudents = new Set(communications.map((c: any) => c.patientName)).size
    const uniqueSchools = new Set(communications.map((c: any) => c.schoolYear)).size

    setData({
      activeStudents: uniqueStudents || 11,
      activeSchools: uniqueSchools || 18,
    })

    const stats: { [key: string]: SchoolStats } = {}
    communications.forEach((comm: any) => {
      if (!stats[comm.schoolYear]) {
        stats[comm.schoolYear] = {
          school: comm.schoolYear,
          students: 0,
          sealant: 0,
          fluoride: 0,
          prophy: 0,
          thirdGrade: 0,
        }
      }
      stats[comm.schoolYear].students += 1
      if (comm.referralType === "TU1") stats[comm.schoolYear].sealant += 1
      if (comm.referralType === "TU2") stats[comm.schoolYear].fluoride += 1
      if (comm.referralType === "TU3") stats[comm.schoolYear].prophy += 1
      if (comm.referralType === "TU0") stats[comm.schoolYear].thirdGrade += 1
    })

    setSchoolStats(Object.values(stats).slice(0, 2))
  }, [])

  const oralHealthData = [
    { category: "History of Caries", yes: 10, no: 85 },
    { category: "Sealant Present", yes: 45, no: 40 },
    { category: "Untreated Caries", yes: 15, no: 70 },
  ]

  const serviceData = [
    { service: "Prophy", yes: 85, no: 15 },
    { service: "Sealant", yes: 80, no: 20 },
    { service: "Fluoride", yes: 70, no: 30 },
  ]

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-400 rounded-lg"></div>
            <div>
              <p className="text-slate-500 text-sm">Active Students</p>
              <p className="text-3xl font-bold text-slate-900">{data.activeStudents}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cyan-400 rounded-lg"></div>
            <div>
              <p className="text-slate-500 text-sm">Active Schools</p>
              <p className="text-3xl font-bold text-slate-900">{data.activeSchools}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">Oral Health Status (%) Summary</h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={oralHealthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="yes" fill="#00d084" />
                <Bar dataKey="no" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">% of children receiving the following service</h3>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={serviceData} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="service" type="category" />
                <Tooltip />
                <Legend />
                <Bar dataKey="yes" fill="#0ea5e9" stackId="a" />
                <Bar dataKey="no" fill="#00d084" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">CSDP's Statistics By School</h3>
          </div>
          <div className="p-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold text-slate-700"># Student Serve</th>
                  <th className="px-4 py-2 text-left font-semibold text-slate-700"># Receiving Sealant</th>
                  <th className="px-4 py-2 text-left font-semibold text-slate-700"># Receiving Fluoride</th>
                  <th className="px-4 py-2 text-left font-semibold text-slate-700"># Receiving Prophy</th>
                  <th className="px-4 py-2 text-left font-semibold text-slate-700"># Students in 3rd Grade</th>
                </tr>
              </thead>
              <tbody>
                {schoolStats.map((school, idx) => (
                  <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="px-4 py-3 text-slate-900">{school.students}</td>
                    <td className="px-4 py-3 text-slate-900">{school.sealant}</td>
                    <td className="px-4 py-3 text-slate-900">{school.fluoride}</td>
                    <td className="px-4 py-3 text-slate-900">{school.prophy}</td>
                    <td className="px-4 py-3 text-slate-900">{school.thirdGrade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">CSDP's Statistics By Facilities</h3>
          </div>
          <div className="p-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold text-slate-700"># People Serve</th>
                  <th className="px-4 py-2 text-left font-semibold text-slate-700"># Receiving Fluoride</th>
                  <th className="px-4 py-2 text-left font-semibold text-slate-700"># Receiving Prophy</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-600 text-center" colSpan={3}>
                    No data available in table
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
