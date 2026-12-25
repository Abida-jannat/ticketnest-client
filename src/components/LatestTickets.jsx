"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";
import TicketCard from "@/components/TicketCard";
import Spinner from "@/components/Spinner";

export default function LatestTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/tickets/latest`)
      .then((r) => r.json())
      .then((d) => setTickets(d.tickets || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <div className="mb-1 text-xs font-bold uppercase tracking-wider text-blue-500">Freshly Added</div>
          <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">Latest Tickets</h2>
        </div>
        <Link href="/tickets" className="text-xs font-bold text-blue-400 hover:text-blue-300">View all tickets →</Link>
      </div>

      {loading ? (
        <Spinner className="min-h-[200px]" />
      ) : tickets.length === 0 ? (
        <p className="rounded-2xl border border-gray-800 bg-gray-950 p-8 text-center text-sm text-gray-500">No tickets have been published yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tickets.map((t) => (
            <TicketCard key={t._id} ticket={t} />
          ))}
        </div>
      )}
    </section>
  );
}
