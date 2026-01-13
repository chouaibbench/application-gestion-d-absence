import React, { useState, useEffect } from "react";
import { AttendanceStatus } from "../types";
import { USERS, GROUPS, MODULES } from "../constants";
import { saveAttendanceBatch, getAttendance } from "../services/db";

const AttendanceTaking = ({ session, onBack }) => {
  const students = USERS.filter((u) => u.groupId === session.groupId);
  const group = GROUPS.find((g) => g.id === session.groupId);
  const module = MODULES.find((m) => m.id === session.moduleId);

  const [attendance, setAttendance] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const existing = getAttendance().filter((r) => r.sessionId === session.id);
    const initial = {};
    existing.forEach((r) => (initial[r.studentId] = r.status));

    students.forEach((s) => {
      if (!initial[s.id]) initial[s.id] = AttendanceStatus.PRESENT;
    });

    setAttendance(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.id]);

  const handleStatusChange = (studentId, status) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSave = async () => {
    setIsSaving(true);

    const records = Object.entries(attendance).map(([studentId, status]) => ({
      id: `${session.id}-${studentId}`,
      sessionId: session.id,
      studentId,
      status,
      timestamp: new Date().toISOString(),
    }));

    saveAttendanceBatch(records);

    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 800);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <button onClick={onBack} className="text-blue-600 font-medium text-sm flex items-center gap-1 mb-2 hover:underline">
            <i className="fa-solid fa-arrow-left"></i> Back to sessions
          </button>
          <h2 className="text-2xl font-bold">Mark Attendance</h2>
          <p className="text-slate-500 flex items-center gap-4 mt-1">
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-users"></i> {group ? group.name : "-"}
            </span>
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-book"></i> {module ? module.name : "-"}
            </span>
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-clock"></i> {session.startTime} - {session.endTime}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {saveSuccess && (
            <span className="text-green-600 font-medium text-sm animate-pulse">
              <i className="fa-solid fa-circle-check"></i> Saved successfully
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Submit Attendance"}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 font-semibold text-slate-600">Student Name</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-center">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{student.name}</p>
                        <p className="text-xs text-slate-400">{student.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center items-center p-1 bg-slate-100 rounded-xl w-fit mx-auto">
                      {[
                        { val: AttendanceStatus.PRESENT, label: "Present", color: "bg-green-500" },
                        { val: AttendanceStatus.LATE, label: "Late", color: "bg-yellow-500" },
                        { val: AttendanceStatus.ABSENT, label: "Absent", color: "bg-red-500" },
                      ].map((option) => (
                        <button
                          key={option.val}
                          onClick={() => handleStatusChange(student.id, option.val)}
                          className={`
                            px-4 py-1.5 rounded-lg text-sm font-bold transition-all
                            ${
                              attendance[student.id] === option.val
                                ? `${option.color} text-white shadow-sm`
                                : "text-slate-500 hover:text-slate-800"
                            }
                          `}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendanceTaking;
