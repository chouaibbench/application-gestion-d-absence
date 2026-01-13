import React from "react";

const StatCard = ({ title, value, icon, color, trend }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
      <div className={`p-4 rounded-xl ${color} bg-opacity-10`}>
        <i className={`fa-solid ${icon} text-xl ${color.replace("bg-", "text-")}`}></i>
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        {trend && (
          <p className="text-xs text-green-600 mt-2 font-medium">
            <i className="fa-solid fa-arrow-trend-up mr-1"></i>
            {trend}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
