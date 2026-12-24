"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaUsers, FaStore, FaTicketAlt, FaHourglassHalf, FaBullhorn, FaExclamationTriangle, FaCheckCircle, FaUserShield } from "react-icons/fa";
import { apiFetch } from "@/lib/api";
import Spinner from "@/components/Spinner";
import { PageHeader, StatCard, Panel, StatusPie, SimpleBar, groupSum } from "@/components/dashboard/DashboardWidgets";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([apiFetch("/api/users").then((r) => r.json()), apiFetch("/api/tickets").then((r) => r.json())])
      .then(([u, t]) => {
        if (!u.success || !t.success) throw new Error(u.message || t.message || "Failed to load dashboard");
        setUsers(u.users || []);
        setTickets(t.tickets || []);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="rounded-2xl border border-red-900/50 bg-red-950/30 p-6 text-sm text-red-400">{error}</p>;

  const role = (r) => users.filter((u) => (u.role || "user") === r).length;
  const status = (s) => tickets.filter((t) => t.verificationStatus === s).length;
  const frauds = users.filter((u) => u.isFraud).length;

  return (
    <div>
      <PageHeader title="Admin Dashboard" subtitle="Overview of users, vendors and tickets on TicketNest." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total users" value={users.length} icon={FaUsers} tone="blue" />
        <StatCard label="Vendors" value={role("vendor")} icon={FaStore} tone="purple" hint={`${frauds} marked fraud`} />
        <StatCard label="Total tickets" value={tickets.length} icon={FaTicketAlt} tone="green" />
        <StatCard label="Awaiting approval" value={status("pending")} icon={FaHourglassHalf} tone="yellow" />
        <StatCard label="Approved tickets" value={status("approved")} icon={FaCheckCircle} tone="green" />
        <StatCard label="Advertised" value={tickets.filter((t) => t.isAdvertised).length} icon={FaBullhorn} tone="blue" hint="Max 6 at a time" />
        <StatCard label="Admins" value={role("admin")} icon={FaUserShield} tone="purple" />
        <StatCard label="Fraud vendors" value={frauds} icon={FaExclamationTriangle} tone="red" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Panel title="Ticket verification status">
          <StatusPie
            data={[
              { name: "Pending", value: status("pending"), color: "#eab308" },
              { name: "Approved", value: status("approved"), color: "#22c55e" },
              { name: "Rejected", value: status("rejected"), color: "#ef4444" },
            ]}
          />
        </Panel>
        <Panel title="Users by role">
          <SimpleBar data={[{ name: "Users", value: role("user") }, { name: "Vendors", value: role("vendor") }, { name: "Admins", value: role("admin") }]} color="#8b5cf6" valueLabel="Accounts" />
        </Panel>
        <Panel title="Tickets by transport">
          <SimpleBar data={groupSum(tickets, (t) => t.transportType || "Other", () => 1)} color="#3b82f6" valueLabel="Tickets" />
        </Panel>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/dashboard/admin/manage-tickets" className="keep-white rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold hover:bg-blue-500">Review tickets{status("pending") ? ` (${status("pending")})` : ""}</Link>
        <Link href="/dashboard/admin/manage-users" className="rounded-xl border border-gray-800 bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:border-blue-500">Manage users</Link>
        <Link href="/dashboard/admin/advertise-tickets" className="rounded-xl border border-gray-800 bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:border-blue-500">Advertise tickets</Link>
      </div>
    </div>
  );
}