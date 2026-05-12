import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  type?: 'availability' | 'consultation' | 'appointment';
}

export function StatusBadge({ status, type = 'availability' }: StatusBadgeProps) {

  let styles = "";

  if (type === 'availability') {
    if (status === 'Available') styles = "bg-emerald-100 text-emerald-700 border-emerald-200";
    else if (status === 'Busy') styles = "bg-amber-100 text-amber-700 border-amber-200";
    else styles = "bg-slate-100 text-slate-700 border-slate-200";
  } else if (type === 'consultation') {
    if (status === 'Online') styles = "bg-blue-100 text-blue-700 border-blue-200";
    else if (status === 'Physical') styles = "bg-purple-100 text-purple-700 border-purple-200";
    else styles = "bg-indigo-100 text-indigo-700 border-indigo-200";
  } else if (type === 'appointment') {
     if (status === 'Confirmed') styles = "bg-emerald-100 text-emerald-700 border-emerald-200";
     else if (status === 'Pending') styles = "bg-amber-100 text-amber-700 border-amber-200";
     else if (status === 'Cancelled') styles = "bg-red-100 text-red-700 border-red-200";
     else styles = "bg-slate-100 text-slate-700 border-slate-200";
  }

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold border", styles)}>
      {status}
    </span>
  );
}
