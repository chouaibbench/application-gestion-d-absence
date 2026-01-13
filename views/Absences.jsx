import React, { useState } from "react";
import { AttendanceStatus, JustificationStatus } from "../types";
import { INITIAL_SESSIONS, MODULES } from "../constants";
import { getAttendance, saveJustification, getJustifications } from "../services/db";

const Absences = ({ user }) => {
  const allAttendance = getAttendance();
  const studentRecords = allAttendance.filter(
    (r) => r.studentId === user.id && r.status !== AttendanceStatus.PRESENT
  );
  const justifications = getJustifications();

  const [selectedRecord, setSelectedRecord] = useState(null);
  const [reason, setReason] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleJustify = (record) => {
    setSelectedRecord(record);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedRecord) return;

    const newJust = {
      id: Math.random().toString(36).substr(2, 9),
      attendanceRecordId: selectedRecord.id,
      studentId: user.id,
      reason,
      fileUrl: "fake-file-path.pdf",
      status: JustificationStatus.PENDING,
    };

    saveJustification(newJust);
    setShowModal(false);
    setReason("");
    setSelectedRecord(null);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">My Absence History</h1>
        <p className="text-slate-500 mt-1">Review your records and provide justifications for absences or lates.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 font-semibold text-slate-600">Date</th>
                <th className="px-6 py-4 font-semibold text-slate-600">Module</th>
                <th className="px-6 py-4 font-semibold text-slate-600">Status</th>
                <th className="px-6 py-4 font-semibold text-slate-600">Justification</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {studentRecords.length > 0 ? (
                studentRecords.map((record) => {
                  const session = INITIAL_SESSIONS.find((s) => s.id === record.sessionId);
                  const module = MODULES.find((m) => m.id === (session ? session.moduleId : undefined));
                  const justification = justifications.find((j) => j.attendanceRecordId === record.id);

                  return (
                    <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-medium">{session ? session.date : ""}</p>
                        <p className="text-xs text-slate-400">
                          {session ? session.startTime : ""} - {session ? session.endTime : ""}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-slate-900 font-medium">{module ? module.name : ""}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-bold ${
                            record.status === AttendanceStatus.ABSENT ? "bg-red-50 text-red-700" : "bg-yellow-50 text-yellow-700"
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {justification ? (
                          <div className="flex items-center gap-2">
                            <span
                              className={`
                                w-2 h-2 rounded-full 
                                ${
                                  justification.status === JustificationStatus.PENDING
                                    ? "bg-blue-500"
                                    : justification.status === JustificationStatus.APPROVED
                                    ? "bg-green-500"
                                    : "bg-red-500"
                                }
                              `}
                            ></span>
                            <span className="text-sm font-medium text-slate-600">{justification.status}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-400 italic">None provided</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {!justification && (
                          <button
                            onClick={() => handleJustify(record)}
                            className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-xl text-sm font-bold transition-all"
                          >
                            Justify
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <i className="fa-solid fa-calendar-check text-4xl text-slate-200 mb-4"></i>
                      <p className="text-slate-400 italic">You have no absences or lates recorded. Good job!</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Submit Justification</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Reason</label>
                <textarea
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  rows={4}
                  placeholder="Describe why you were absent or late..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Document (PDF/Image)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
                  <i className="fa-solid fa-cloud-arrow-up text-3xl text-slate-300 group-hover:text-blue-500 mb-2"></i>
                  <p className="text-sm text-slate-500">Click to upload your medical certificate or document</p>
                  <p className="text-xs text-slate-400 mt-1">Maximum size 5MB</p>
                  <input type="file" className="hidden" />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-2xl font-bold hover:bg-slate-200">
                  Cancel
                </button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20">
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Absences;
