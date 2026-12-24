"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaTicketAlt, FaCheckCircle, FaShoppingCart, FaMoneyBillWave, FaHourglassHalf } from "react-icons/fa";
import { apiFetch } from "@/lib/api";
import Spinner from "@/components/Spinner";
import { PageHeader, StatCard, Panel, StatusPie, SimpleBar, groupSum } from "@/components/dashboard/DashboardWidgets";

export default function VendorDashboard() {
  const [tickets, setTickets] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([apiFetch("/api/tickets/vendor").then((r) => r.json()), apiFetch("/api/bookings/vendor").then((r) => r.json())])
      .then(([t, b]) => {
        if (!t.success || !b.success) throw new Error(t.message || b.message || "Failed to load dashboard");
        setTickets(t.tickets || []);
        setBookings(b.bookings || []);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="rounded-2xl border border-red-900/50 bg-red-950/30 p-6 text-sm text-red-400">{error}</p>;

  const paid = bookings.filter((b) => b.status === "paid");
  const count = (s) => bookings.filter((b) => b.status === s).length;
  const sold = paid.reduce((sum, b) => sum + Number(b.quantity || 0), 0);
  const revenue = paid.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  return (
    <div>
      <PageHeader title="Vendor Dashboard" subtitle="Your tickets, booking requests and earnings at a glance." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Tickets added" value={tickets.length} icon={FaTicketAlt} tone="blue" />
        <StatCard label="Approved" value={tickets.filter((t) => t.verificationStatus === "approved").length} icon={FaCheckCircle} tone="green" />
        <StatCard label="Tickets sold" value={sold} icon={FaShoppingCart} tone="purple" />
        <StatCard label="Total revenue" value={`৳${revenue.toLocaleString()}`} icon={FaMoneyBillWave} tone="green" />
        <StatCard label="Pending requests" value={count("pending")} icon={FaHourglassHalf} tone="yellow" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Panel title="Booking requests by status">
          <StatusPie
            data={[
              { name: "Pending", value: count("pending"), color: "#eab308" },
              { name: "Accepted", value: count("accepted"), color: "#3b82f6" },
              { name: "Paid", value: count("paid"), color: "#22c55e" },
              { name: "Rejected", value: count("rejected"), color: "#ef4444" },
            ]}
          />
        </Panel>
        <Panel title="Revenue by ticket (৳)">
          <SimpleBar data={groupSum(paid, (b) => b.ticketTitle, (b) => Number(b.totalPrice || 0))} color="#22c55e" valueLabel="Revenue (৳)" />
        </Panel>
        <Panel title="Tickets by verification">
          <SimpleBar
            data={[
              { name: "Pending", value: tickets.filter((t) => t.verificationStatus === "pending").length },
              { name: "Approved", value: tickets.filter((t) => t.verificationStatus === "approved").length },
              { name: "Rejected", value: tickets.filter((t) => t.verificationStatus === "rejected").length },
            ]}
            color="#3b82f6"
            valueLabel="Tickets"
          />
        </Panel>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/dashboard/vendor/add-ticket" className="keep-white rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold hover:bg-blue-500">Add a ticket</Link>
        <Link href="/dashboard/vendor/requests" className="rounded-xl border border-gray-800 bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:border-blue-500">Booking requests{count("pending") ? ` (${count("pending")})` : ""}</Link>
        <Link href="/dashboard/vendor/revenue" className="rounded-xl border border-gray-800 bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:border-blue-500">Revenue overview</Link>
      </div>
    </div>
  );
}