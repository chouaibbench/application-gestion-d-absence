import React, { useState, useEffect } from "react";
import { JustificationStatus, AttendanceStatus } from "../types";
import { USERS, INITIAL_SESSIONS, MODULES } from "../constants";
import { getJustifications, updateJustification, getAttendance } from "../services/db";

const AdminJustifications = () => {
  const [justifications, setJustifications] = useState([]);
  const [selectedJ, setSelectedJ] = useState(null);
  const [comment, setComment] = useState("");

  const loadData = () => {
    setJustifications(getJustifications().filter((j) => j.status === JustificationStatus.PENDING));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleReview = (status) => {
    if (!selectedJ) return;
    updateJustification(selectedJ.id, {
      status,
      reviewComment: comment,
      reviewDate: new Date().toISOString(),
    });
    setSelectedJ(null);
    setComment("");
    loadData();
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Pending Justifications</h1>
        <p className="text-slate-500 mt-1">Review student documents and approve or reject their requests.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {justifications.length > 0 ? (
            justifications.map((j) => {
              const student = USERS.find((u) => u.id === j.studentId);
              const record = getAttendance().find((r) => r.id === j.attendanceRecordId);
              const session = INITIAL_SESSIONS.find((s) => s.id === (record ? record.sessionId : undefined));
              const module = MODULES.find((m) => m.id === (session ? session.moduleId : undefined));

              return (
                <div
                  key={j.id}
                  className={`
                    bg-white p-6 rounded-2xl shadow-sm border transition-all cursor-pointer
                    ${selectedJ && selectedJ.id === j.id ? "border-blue-500 ring-2 ring-blue-100" : "border-slate-100 hover:border-slate-200"}
                  `}
                  onClick={() => setSelectedJ(j)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                        {student ? student.name.charAt(0) : "?"}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{student ? student.name : "Unknown"}</p>
                        <p className="text-xs text-slate-500">Group: {student ? student.groupId : "-"}</p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        record && record.status === AttendanceStatus.ABSENT ? "bg-red-50 text-red-600" : "bg-yellow-50 text-yellow-600"
                      }`}
                    >
                      {record ? record.status : "-"}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl mb-4">
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Reason</p>
                    <p className="text-slate-700 text-sm italic">"{j.reason}"</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <i className="fa-solid fa-calendar"></i> {session ? session.date : "-"}
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="fa-solid fa-book"></i> {module ? module.name : "-"}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 text-2xl">
                <i className="fa-solid fa-inbox"></i>
              </div>
              <p className="text-slate-400 font-medium">No pending justifications to review.</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          {selectedJ ? (
            <div className="bg-white p-6 rounded-3xl shadow-xl border border-blue-50 sticky top-8 animate-in slide-in-from-right-4">
              <h3 className="text-lg font-bold mb-6">Review Action</h3>

              <div className="mb-6">
                <p className="text-sm font-bold text-slate-700 mb-2">Supporting Document</p>
                <div className="aspect-video bg-slate-100 rounded-2xl flex flex-col items-center justify-center border border-slate-200">
                  <i className="fa-solid fa-file-pdf text-4xl text-red-400 mb-2"></i>
                  <p className="text-xs font-bold text-slate-500">justification_doc_001.pdf</p>
                  <button className="mt-4 text-blue-600 text-sm font-bold hover:underline">Download / View</button>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-2">Reviewer Comment (Required if rejected)</label>
                <textarea
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  rows={3}
                  placeholder="Internal note or feedback to student..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleReview(JustificationStatus.APPROVED)}
                  className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-check"></i>
                  Approve Justification
                </button>

                <button
                  onClick={() => handleReview(JustificationStatus.REJECTED)}
                  disabled={!comment.trim()}
                  className="w-full border-2 border-red-100 text-red-600 py-3 rounded-xl font-bold hover:bg-red-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <i className="fa-solid fa-xmark"></i>
                  Reject Request
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-slate-100/50 p-10 rounded-3xl border border-dashed border-slate-300 text-center sticky top-8">
              <p className="text-slate-400 text-sm">Select a justification from the list to start reviewing.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminJustifications;
