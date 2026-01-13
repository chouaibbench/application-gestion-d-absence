import React from "react";
import { UserRole, AttendanceStatus, JustificationStatus } from "../types";
import StatCard from "../components/StatCard";
import { INITIAL_SESSIONS, MODULES, GROUPS, USERS } from "../constants";
import { getAttendance, getJustifications } from "../services/db";

const Dashboard = ({ user, onTakeAttendance }) => {
  const attendanceData = getAttendance();
  const justifications = getJustifications();

  const renderTeacherDashboard = () => {
    const today = new Date().toISOString().split("T")[0];
    const todaySessions = INITIAL_SESSIONS.filter((s) => s.date === today && s.teacherId === user.id);

    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Bonjour, Mr. {user.name.split(" ")[0]}</h1>
          <p className="text-slate-500 mt-1">Here is your teaching schedule for today.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Today's Sessions" value={todaySessions.length} icon="fa-chalkboard-user" color="bg-blue-500" />
          <StatCard title="Avg. Attendance" value="94%" icon="fa-users" color="bg-green-500" />
          <StatCard title="Modules Taught" value="3" icon="fa-book" color="bg-purple-500" />
        </div>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold mb-4">Upcoming Sessions</h2>
          <div className="space-y-4">
            {todaySessions.length > 0 ? (
              todaySessions.map((session) => {
                const group = GROUPS.find((g) => g.id === session.groupId);
                const module = MODULES.find((m) => m.id === session.moduleId);
                const isMarked = attendanceData.some((r) => r.sessionId === session.id);

                return (
                  <div key={session.id} className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all bg-slate-50/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-slate-100">
                        <i className="fa-solid fa-clock text-blue-500"></i>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{module ? module.name : "-"}</p>
                        <div className="flex items-center gap-3 text-sm text-slate-500">
                          <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-bold uppercase">{group ? group.name : "-"}</span>
                          <span>
                            {session.startTime} - {session.endTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 md:mt-0">
                      <button
                        onClick={() => onTakeAttendance(session)}
                        className={`
                          px-6 py-2 rounded-xl font-bold transition-all
                          ${
                            isMarked
                              ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                              : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20"
                          }
                        `}
                      >
                        {isMarked ? "Edit Attendance" : "Take Attendance"}
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-slate-400 italic text-center py-10">No sessions scheduled for today.</p>
            )}
          </div>
        </section>
      </div>
    );
  };

  const renderStudentDashboard = () => {
    const studentAbsences = attendanceData.filter((r) => r.studentId === user.id && r.status === AttendanceStatus.ABSENT);
    const studentLates = attendanceData.filter((r) => r.studentId === user.id && r.status === AttendanceStatus.LATE);
    const pendingJustifications = justifications.filter((j) => j.studentId === user.id && j.status === JustificationStatus.PENDING);

    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, {user.name}</h1>
          <p className="text-slate-500 mt-1">Keep track of your attendance and submit justifications.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Absences" value={studentAbsences.length} icon="fa-user-xmark" color="bg-red-500" />
          <StatCard title="Late Arrivals" value={studentLates.length} icon="fa-stopwatch" color="bg-yellow-500" />
          <StatCard title="Pending Justifications" value={pendingJustifications.length} icon="fa-file-circle-question" color="bg-blue-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {attendanceData
                .filter((r) => r.studentId === user.id)
                .slice(-5)
                .reverse()
                .map((record) => {
                  const session = INITIAL_SESSIONS.find((s) => s.id === record.sessionId);
                  const module = MODULES.find((m) => m.id === (session ? session.moduleId : undefined));

                  return (
                    <div key={record.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            record.status === AttendanceStatus.ABSENT ? "bg-red-500" : record.status === AttendanceStatus.LATE ? "bg-yellow-500" : "bg-green-500"
                          }`}
                        ></div>
                        <div>
                          <p className="font-medium text-sm">{module ? module.name : "-"}</p>
                          <p className="text-xs text-slate-400">{session ? session.date : "-"}</p>
                        </div>
                      </div>

                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded ${
                          record.status === AttendanceStatus.ABSENT
                            ? "text-red-700 bg-red-50"
                            : record.status === AttendanceStatus.LATE
                            ? "text-yellow-700 bg-yellow-50"
                            : "text-green-700 bg-green-50"
                        }`}
                      >
                        {record.status}
                      </span>
                    </div>
                  );
                })}
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-4">Justification Summary</h2>
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                <i className="fa-solid fa-file-shield text-3xl text-blue-500"></i>
              </div>
              <p className="text-slate-600 mb-2">You have {pendingJustifications.length} pending reviews.</p>
              <button className="text-blue-600 font-bold hover:underline">View All Requests</button>
            </div>
          </section>
        </div>
      </div>
    );
  };

  const renderAdminDashboard = () => {
    const pendingJustifications = justifications.filter((j) => j.status === JustificationStatus.PENDING);
    const totalAbsences = attendanceData.filter((r) => r.status === AttendanceStatus.ABSENT).length;

    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Administration Overview</h1>
          <p className="text-slate-500 mt-1">Real-time statistics for the center.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard title="Total Groups" value={GROUPS.length} icon="fa-users-rectangle" color="bg-blue-500" />
          <StatCard title="Weekly Absences" value={totalAbsences} icon="fa-user-large-slash" color="bg-red-500" trend="+4% from last week" />
          <StatCard title="Teachers" value={USERS.filter((u) => u.role === UserRole.TEACHER).length} icon="fa-user-tie" color="bg-purple-500" />
          <StatCard title="Review Required" value={pendingJustifications.length} icon="fa-circle-exclamation" color="bg-orange-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-6">Critical Absenteeism (High Risk Students)</h2>
            <div className="space-y-5">
              {USERS.filter((u) => u.role === UserRole.STUDENT)
                .slice(0, 3)
                .map((student) => (
                  <div key={student.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{student.name}</p>
                        <p className="text-xs text-slate-500">Group: {(GROUPS.find((g) => g.id === student.groupId) || {}).name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-red-600 font-bold">12h</p>
                      <p className="text-[10px] uppercase text-slate-400 tracking-wider">Unjustified</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl shadow-xl text-white">
            <h3 className="text-xl font-bold mb-4">Quick Reports</h3>
            <p className="text-blue-100 text-sm mb-6 leading-relaxed">
              Generate instant monthly reports for the pedagogical board with one click.
            </p>
            <div className="space-y-3">
              <button className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-xl flex items-center justify-between px-4 transition-all">
                <span>Group Performance</span>
                <i className="fa-solid fa-chevron-right text-xs"></i>
              </button>
              <button className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-xl flex items-center justify-between px-4 transition-all">
                <span>Teacher Logs</span>
                <i className="fa-solid fa-chevron-right text-xs"></i>
              </button>
              <button className="w-full bg-white/20 hover:bg-white/30 py-3 rounded-xl flex items-center justify-center gap-2 font-bold mt-4 transition-all shadow-lg">
                <i className="fa-solid fa-file-export"></i>
                <span>Export All Stats</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  switch (user.role) {
    case UserRole.TEACHER:
      return renderTeacherDashboard();
    case UserRole.STUDENT:
      return renderStudentDashboard();
    case UserRole.ADMIN:
      return renderAdminDashboard();
    default:
      return null;
  }
};

export default Dashboard;
