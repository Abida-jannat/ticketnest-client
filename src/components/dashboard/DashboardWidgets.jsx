"use client";

import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";

const tones = {
  blue: "bg-blue-500/10 text-blue-400",
  green: "bg-green-500/10 text-green-500",
  yellow: "bg-yellow-500/10 text-yellow-500",
  red: "bg-red-500/10 text-red-400",
  purple: "bg-purple-500/10 text-purple-400",
};

export const tooltipStyle = {
  background: "#0f172a",
  border: "1px solid #334155",
  borderRadius: 12,
  color: "#fff",
  fontSize: 12,
};

export function PageHeader({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-black tracking-tight text-white">{title}</h1>
      {subtitle && <p className="mt-2 text-sm text-gray-400">{subtitle}</p>}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, tone = "blue", hint }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-gray-800 bg-gray-950 p-5">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
        {Icon && <Icon size={20} />}
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-gray-400">{label}</p>
        <p className="truncate text-2xl font-black text-white">{value}</p>
        {hint && <p className="truncate text-[11px] text-gray-500">{hint}</p>}
      </div>
    </div>
  );
}

export function Panel({ title, children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-gray-800 bg-gray-950 p-5 ${className}`}>
      <h3 className="mb-4 text-sm font-bold text-white">{title}</h3>
      {children}
    </div>
  );
}

const Empty = () => (
  <div className="flex h-64 items-center justify-center text-xs text-gray-500">No data to show yet.</div>
);

// data: [{ name, value, color }]
export function StatusPie({ data }) {
  const shown = data.filter((d) => d.value > 0);
  if (!shown.length) return <Empty />;
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={shown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3} stroke="none">
            {shown.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

// data: [{ name, value }]
export function SimpleBar({ data, color = "#3b82f6", valueLabel = "Value" }) {
  if (!data.length) return <Empty />;
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(148,163,184,0.1)" }} />
          <Bar dataKey="value" name={valueLabel} fill={color} radius={[6, 6, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function groupSum(items, keyFn, valueFn, limit = 6) {
  const map = new Map();
  items.forEach((i) => map.set(keyFn(i), (map.get(keyFn(i)) || 0) + valueFn(i)));
  return [...map.entries()]
    .map(([name, value]) => ({ name: String(name).length > 14 ? String(name).slice(0, 13) + "…" : String(name), value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
}