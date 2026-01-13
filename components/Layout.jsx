import React from "react";
import { UserRole } from "../types";

const Layout = ({ user, onLogout, children, activeView, setActiveView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "fa-gauge-high", roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT] },
    { id: "sessions", label: "Sessions", icon: "fa-calendar-days", roles: [UserRole.ADMIN, UserRole.TEACHER] },
    { id: "absences", label: "My Absences", icon: "fa-user-clock", roles: [UserRole.STUDENT] },
    { id: "justifications", label: "Justifications", icon: "fa-file-signature", roles: [UserRole.ADMIN] },
    { id: "reports", label: "Reports", icon: "fa-chart-pie", roles: [UserRole.ADMIN] },
  ];

  const filteredMenu = menuItems.filter((item) => item.roles.includes(user.role));

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      <header className="md:hidden bg-blue-700 text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-graduation-cap text-2xl"></i>
          <span className="font-bold text-lg">OFPPT Attendance</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <i className={`fa-solid ${isMobileMenuOpen ? "fa-xmark" : "fa-bars"} text-2xl`}></i>
        </button>
      </header>

      <aside
        className={`
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 fixed md:static inset-y-0 left-0 z-40
          w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out
          flex flex-col shadow-2xl md:shadow-none
        `}
      >
        <div className="hidden md:flex items-center gap-3 p-6 border-b border-slate-800">
          <div className="bg-blue-600 p-2 rounded-lg">
            <i className="fa-solid fa-graduation-cap text-xl"></i>
          </div>
          <h1 className="font-bold text-xl tracking-tight">Attendance Pro</h1>
        </div>

        <nav className="flex-1 mt-4 px-4 space-y-1">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${
                  activeView === item.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }
              `}
            >
              <i className={`fa-solid ${item.icon} w-6`}></i>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 mt-auto bg-slate-900/50">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white uppercase">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-slate-400 capitalize">{String(user.role).toLowerCase()}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <i className="fa-solid fa-right-from-bracket w-6"></i>
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
};

export default Layout;
