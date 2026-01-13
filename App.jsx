import React, { useState, useEffect } from "react";
import { USERS } from "./constants";
import Layout from "./components/Layout";
import Dashboard from "./views/Dashboard";
import AttendanceTaking from "./views/AttendanceTaking";
import Absences from "./views/Absences";
import AdminJustifications from "./views/AdminJustifications";
import Reports from "./views/Reports";

const App = () => {
  const [auth, setAuth] = useState({ user: null, isAuthenticated: false });
  const [email, setEmail] = useState("");
  const [activeView, setActiveView] = useState("dashboard");
  const [takingAttendanceSession, setTakingAttendanceSession] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("ofppt_auth");
    if (saved) setAuth({ user: JSON.parse(saved), isAuthenticated: true });
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const user = USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setAuth({ user, isAuthenticated: true });
      localStorage.setItem("ofppt_auth", JSON.stringify(user));
    } else {
      alert("Invalid user. Try: admin@ofppt.ma, teacher@ofppt.ma, or s1@ofppt.ma");
    }
  };

  const handleLogout = () => {
    setAuth({ user: null, isAuthenticated: false });
    localStorage.removeItem("ofppt_auth");
    setTakingAttendanceSession(null);
    setActiveView("dashboard");
  };

  if (!auth.isAuthenticated || !auth.user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl -z-10 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl -z-10 opacity-60"></div>

        <div className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl p-8 border border-white/50 backdrop-blur-sm z-10">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/30 transform -rotate-6">
              <i className="fa-solid fa-graduation-cap text-3xl text-white"></i>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
            <p className="text-slate-500 mt-2 font-medium">Log in to manage your training records</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Email Address</label>
              <div className="relative group">
                <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"></i>
                <input
                  type="email"
                  required
                  placeholder="admin@ofppt.ma"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Password</label>
              <div className="relative group">
                <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"></i>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none transition-all"
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95">
              Sign In
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap justify-center gap-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 w-full text-center mb-2">Demo Credentials</span>
            <button onClick={() => setEmail("admin@ofppt.ma")} className="bg-slate-100 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200">
              Admin
            </button>
            <button onClick={() => setEmail("teacher@ofppt.ma")} className="bg-slate-100 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200">
              Teacher
            </button>
            <button onClick={() => setEmail("s1@ofppt.ma")} className="bg-slate-100 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200">
              Student
            </button>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (takingAttendanceSession) {
      return <AttendanceTaking session={takingAttendanceSession} onBack={() => setTakingAttendanceSession(null)} />;
    }

    switch (activeView) {
      case "dashboard":
        return <Dashboard user={auth.user} onTakeAttendance={setTakingAttendanceSession} />;
      case "sessions":
        return <Dashboard user={auth.user} onTakeAttendance={setTakingAttendanceSession} />;
      case "absences":
        return <Absences user={auth.user} />;
      case "justifications":
        return <AdminJustifications />;
      case "reports":
        return <Reports />;
      default:
        return <Dashboard user={auth.user} onTakeAttendance={setTakingAttendanceSession} />;
    }
  };

  return (
    <Layout
      user={auth.user}
      onLogout={handleLogout}
      activeView={activeView}
      setActiveView={(v) => {
        setActiveView(v);
        setTakingAttendanceSession(null);
      }}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
