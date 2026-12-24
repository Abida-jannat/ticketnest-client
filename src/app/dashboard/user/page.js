"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaTicketAlt, FaHourglassHalf, FaCreditCard, FaCheckCircle, FaWallet, FaArrowRight } from "react-icons/fa";
import { apiFetch } from "@/lib/api";
import Spinner from "@/components/Spinner";
import { PageHeader, StatCard, Panel, StatusPie, SimpleBar, groupSum } from "@/components/dashboard/DashboardWidgets";

export default function UserDashboard() {
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([apiFetch("/api/bookings/user").then((r) => r.json()), apiFetch("/api/payments/user").then((r) => r.json())])
      .then(([b, p]) => {
        if (!b.success || !p.success) throw new Error(b.message || p.message || "Failed to load dashboard");
        setBookings(b.bookings || []);
        setPayments(p.payments || []);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="rounded-2xl border border-red-900/50 bg-red-950/30 p-6 text-sm text-red-400">{error}</p>;

  const count = (s) => bookings.filter((b) => b.status === s).length;
  const spent = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const upcoming = bookings
    .filter((b) => ["accepted", "paid"].includes(b.status) && new Date(b.departureDateTime) > new Date())
    .sort((a, b) => new Date(a.departureDateTime) - new Date(b.departureDateTime))[0];

  return (
    <div>
      <PageHeader title="User Dashboard" subtitle="Your bookings, payments and upcoming trips." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total bookings" value={bookings.length} icon={FaTicketAlt} tone="blue" />
        <StatCard label="Pending" value={count("pending")} icon={FaHourglassHalf} tone="yellow" />
        <StatCard label="Ready to pay" value={count("accepted")} icon={FaCreditCard} tone="purple" />
        <StatCard label="Paid" value={count("paid")} icon={FaCheckCircle} tone="green" />
        <StatCard label="Total spent" value={`৳${spent.toLocaleString()}`} icon={FaWallet} tone="green" />
      </div>

      {upcoming && (
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-blue-500/30 bg-blue-500/10 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-400">Next trip</p>
            <p className="mt-1 text-lg font-black text-white">{upcoming.ticketTitle}</p>
            <p className="text-sm text-gray-400">
              {upcoming.from} → {upcoming.to} · {new Date(upcoming.departureDateTime).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
            </p>
          </div>
          <Link href="/dashboard/user/booked-tickets" className="keep-white inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold hover:bg-blue-500">
            {upcoming.status === "accepted" ? "Pay now" : "View ticket"} <FaArrowRight size={11} />
          </Link>
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Bookings by status">
          <StatusPie
            data={[
              { name: "Pending", value: count("pending"), color: "#eab308" },
              { name: "Accepted", value: count("accepted"), color: "#3b82f6" },
              { name: "Paid", value: count("paid"), color: "#22c55e" },
              { name: "Rejected", value: count("rejected"), color: "#ef4444" },
            ]}
          />
        </Panel>
        <Panel title="Spending by ticket (৳)">
          <SimpleBar data={groupSum(payments, (p) => p.ticketTitle, (p) => Number(p.amount || 0))} color="#22c55e" valueLabel="Spent (৳)" />
        </Panel>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/tickets" className="keep-white rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold hover:bg-blue-500">Browse tickets</Link>
        <Link href="/dashboard/user/booked-tickets" className="rounded-xl border border-gray-800 bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:border-blue-500">My booked tickets</Link>
        <Link href="/dashboard/user/transactions" className="rounded-xl border border-gray-800 bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:border-blue-500">Transaction history</Link>
      </div>
    </div>
  );
}