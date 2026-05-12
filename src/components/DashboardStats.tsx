import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export function DashboardStats({ title, value, icon, trend, trendUp }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
      <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 leading-none">{value}</h3>
        {trend && (
            <p className={`text-xs font-medium mt-2 ${trendUp ? 'text-emerald-600' : 'text-amber-600'}`}>
                {trendUp ? '↑' : '↓'} {trend}
            </p>
        )}
      </div>
    </div>
  );
}
