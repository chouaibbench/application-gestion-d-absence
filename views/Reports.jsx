import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from "recharts";

const dataByGroup = [
  { name: "DEV101", absences: 24, late: 12 },
  { name: "DEV102", absences: 18, late: 8 },
  { name: "ID101", absences: 35, late: 15 },
  { name: "ID102", absences: 12, late: 5 },
  { name: "GE101", absences: 28, late: 20 },
];

const pieData = [
  { name: "Justified", value: 65, color: "#10b981" },
  { name: "Unjustified", value: 35, color: "#ef4444" },
];

const Reports = () => {
  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports & Insights</h1>
          <p className="text-slate-500 mt-1">Analytical view of attendance trends across all groups.</p>
        </div>
        <div className="flex gap-3">
          <select className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Last 30 Days</option>
            <option>Last Quarter</option>
            <option>Full Academic Year</option>
          </select>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20 flex items-center gap-2 text-sm">
            <i className="fa-solid fa-download"></i>
            Export PDF
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Absences by Group</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataByGroup}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <Tooltip cursor={{ fill: "#f8fafc" }} contentStyle={{ borderRadius: "16px", border: "none", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }} />
                <Bar dataKey="absences" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={24} />
                <Bar dataKey="late" fill="#f59e0b" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
              <span className="w-3 h-3 bg-blue-500 rounded-sm"></span> Absences
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
              <span className="w-3 h-3 bg-yellow-500 rounded-sm"></span> Late Arrivals
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Justification Status Ratio</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={8} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-900">65%</span>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Justified</span>
            </div>
          </div>

          <div className="space-y-3 mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex justify-between items-center px-4 py-2 bg-slate-50 rounded-xl">
                <span className="text-sm font-medium text-slate-700">{item.name}</span>
                <span className="text-sm font-bold" style={{ color: item.color }}>
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl">
            <i className="fa-solid fa-wand-magic-sparkles"></i>
          </div>
          <div>
            <h4 className="text-xl font-bold">AI Attendance Advisor</h4>
            <p className="text-blue-200 text-sm mt-1 max-w-md">Our smart algorithm detected a 12% increase in absences on Monday mornings for Group ID102.</p>
          </div>
        </div>
        <button className="bg-white text-slate-900 px-8 py-3 rounded-2xl font-bold hover:bg-blue-50 transition-all flex items-center gap-2 whitespace-nowrap">
          View Detailed Insight
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default Reports;
