"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { FaArrowRight, FaFilePdf } from "react-icons/fa";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import Spinner from "@/components/Spinner";

const badge = {
  pending: "bg-yellow-500/15 text-yellow-500",
  accepted: "bg-blue-500/15 text-blue-400",
  rejected: "bg-red-500/15 text-red-400",
  paid: "bg-green-500/15 text-green-500",
};

const fmt = (d) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

function timeLeft(date) {
  const diff = new Date(date).getTime() - Date.now();
  if (diff <= 0) return null;
  const p = (n) => String(n).padStart(2, "0");
  return `${Math.floor(diff / 86400000)}d ${p(Math.floor((diff / 3600000) % 24))}h ${p(Math.floor((diff / 60000) % 60))}m ${p(Math.floor((diff / 1000) % 60))}s`;
}

async function downloadPdf(b, userName) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, 210, 32, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text("TicketNest - E-Ticket", 14, 21);
  doc.setTextColor(20, 20, 20);
  doc.setFontSize(14);
  doc.text(b.ticketTitle, 14, 48);
  doc.setFontSize(11);
  const rows = [
    ["Passenger", userName || b.userName],
    ["Route", `${b.from} -> ${b.to}`],
    ["Transport", b.transportType || "-"],
    ["Departure", fmt(b.departureDateTime)],
    ["Quantity", String(b.quantity)],
    ["Unit price", `BDT ${b.unitPrice}`],
    ["Total paid", `BDT ${b.totalPrice}`],
    ["Booking ID", String(b._id)],
    ["Status", "PAID"],
  ];
  rows.forEach(([k, v], i) => {
    doc.setTextColor(110, 110, 110);
    doc.text(k, 14, 64 + i * 10);
    doc.setTextColor(20, 20, 20);
    doc.text(String(v), 60, 64 + i * 10);
  });
  doc.setFontSize(9);
  doc.setTextColor(130, 130, 130);
  doc.text("Please carry this ticket (digital or printed) when you travel. Thank you for choosing TicketNest.", 14, 170);
  doc.save(`ticket-${b._id}.pdf`);
}

function BookingCard({ booking, userName, onChanged }) {
  const [left, setLeft] = useState(() => timeLeft(booking.departureDateTime));
  const [busy, setBusy] = useState(false);
  const departed = !left;
  const showCountdown = booking.status !== "rejected" && !departed;

  useEffect(() => {
    if (booking.status === "rejected") return;
    const t = setInterval(() => setLeft(timeLeft(booking.departureDateTime)), 1000);
    return () => clearInterval(t);
  }, [booking.departureDateTime, booking.status]);

  const pay = async () => {
    setBusy(true);
    try {
      const res = await apiFetch("/api/payments/create-checkout-session", {
        method: "POST",
        body: JSON.stringify({ bookingId: booking._id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to start payment");
      window.location.href = data.url;
    } catch (e) {
      toast.error(e.message);
      setBusy(false);
    }
  };

  const cancel = async () => {
    if (!confirm("Cancel this booking request?")) return;
    setBusy(true);
    try {
      const res = await apiFetch(`/api/bookings/${booking._id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      toast.success("Booking cancelled");
      onChanged();
    } catch (e) {
      toast.error(e.message || "Failed to cancel");
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-950">
      <div className="h-44 bg-gray-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {booking.image ? <img src={booking.image} alt={booking.ticketTitle} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-xs text-gray-500">No image</div>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 font-bold text-white">{booking.ticketTitle}</h3>
          <span className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold capitalize ${badge[booking.status] || ""}`}>{booking.status}</span>
        </div>
        <p className="mb-3 flex items-center gap-2 rounded-lg bg-gray-900 p-2.5 text-sm font-medium text-gray-300">{booking.from} <FaArrowRight size={10} className="text-blue-500" /> {booking.to}</p>

        <dl className="space-y-1.5 text-sm">
          <div className="flex justify-between"><dt className="text-gray-500">Quantity</dt><dd className="font-semibold text-white">{booking.quantity}</dd></div>
          <div className="flex justify-between"><dt className="text-gray-500">Departure</dt><dd className="font-semibold text-white">{fmt(booking.departureDateTime)}</dd></div>
          <div className="flex justify-between border-t border-gray-800 pt-2"><dt className="text-gray-400">Total price</dt><dd className="text-lg font-black text-blue-400">৳{Number(booking.totalPrice).toLocaleString()}</dd></div>
        </dl>

        {showCountdown && booking.status !== "paid" && (
          <div className="mt-4 rounded-lg bg-blue-500/10 p-2.5 text-center">
            <p className="text-[10px] uppercase tracking-wider text-blue-400">Time remaining</p>
            <p className="font-mono text-base font-bold text-white">{left}</p>
          </div>
        )}

        <div className="mt-auto space-y-2 pt-4">
          {booking.status === "accepted" && !departed && (
            <button onClick={pay} disabled={busy} className="keep-white w-full rounded-xl bg-blue-600 py-3 text-sm font-bold hover:bg-blue-500 disabled:opacity-50">
              {busy ? "Redirecting..." : `Pay Now – ৳${Number(booking.totalPrice).toLocaleString()}`}
            </button>
          )}
          {booking.status === "accepted" && departed && (
            <p className="rounded-lg bg-red-500/10 p-2.5 text-center text-xs font-semibold text-red-400">Departure passed – payment unavailable</p>
          )}
          {booking.status === "pending" && (
            <button onClick={cancel} disabled={busy} className="w-full rounded-xl border border-red-900/60 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-950/30 disabled:opacity-50">Cancel booking</button>
          )}
          {booking.status === "paid" && (
            <button onClick={() => downloadPdf(booking, userName)} className="flex w-full items-center justify-center gap-2 rounded-xl border border-green-700/50 bg-green-500/10 py-2.5 text-sm font-bold text-green-500 hover:bg-green-500/20">
              <FaFilePdf /> Download PDF ticket
            </button>
          )}
          {booking.status === "rejected" && <p className="rounded-lg bg-red-500/10 p-2.5 text-center text-xs font-semibold text-red-400">Rejected by the vendor</p>}
        </div>
      </div>
    </div>
  );
}

export default function MyBookedTickets() {
  const { data: session, isPending } = useSession();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const confirmed = useRef(false);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch("/api/bookings/user");
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setBookings(data.bookings || []);
    } catch (e) {
      toast.error(e.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending || !session?.user) return;
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");

    (async () => {
      if (sessionId && !confirmed.current) {
        confirmed.current = true;
        try {
          const res = await apiFetch("/api/payments/confirm", { method: "POST", body: JSON.stringify({ sessionId }) });
          const data = await res.json();
          if (!res.ok) throw new Error(data.message);
          toast.success("Payment successful! Your ticket is confirmed.");
        } catch (e) {
          toast.error(e.message || "Could not verify payment");
        }
        window.history.replaceState({}, "", window.location.pathname);
      } else if (params.get("payment") === "cancelled") {
        toast.info("Payment cancelled");
        window.history.replaceState({}, "", window.location.pathname);
      }
      load();
    })();
  }, [isPending, session, load]);

  if (isPending || loading) return <Spinner />;

  return (
    <div>
      <h1 className="text-3xl font-black text-white">My Booked Tickets</h1>
      <p className="mb-8 mt-2 text-sm text-gray-400">Track your booking requests and complete payments.</p>
      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-gray-800 bg-gray-950 p-12 text-center text-sm text-gray-400">You haven&apos;t booked any tickets yet.</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {bookings.map((b) => (
            <BookingCard key={b._id} booking={b} userName={session?.user?.name} onChanged={load} />
          ))}
        </div>
      )}
    </div>
  );
}
