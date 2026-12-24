"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FaCheck, FaArrowRight, FaUser, FaTimes } from "react-icons/fa";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import RoleGuard from "@/components/RoleGuard";
import Spinner from "@/components/Spinner";
import { formatDeparture } from "@/components/TicketCard";

function getTimeLeft(date) {
  const diff = new Date(date).getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

function Details() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const role = session?.user?.role || "user";

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(null);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    apiFetch(`/api/tickets/${id}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.message || "Ticket not found");
        setTicket(d.ticket);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!ticket) return;
    const tick = () => setTimeLeft(getTimeLeft(ticket.departureDateTime));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [ticket]);

  if (loading) return <Spinner />;
  if (error || !ticket)
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h2 className="text-2xl font-black text-white">{error || "Ticket not found"}</h2>
        <button onClick={() => router.push("/tickets")} className="keep-white mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold">Back to tickets</button>
      </div>
    );

  const departed = !timeLeft;
  const soldOut = Number(ticket.quantity) <= 0;
  const notUser = role !== "user";
  const disabled = departed || soldOut || notUser;
  const reason = departed ? "Departure time has passed" : soldOut ? "Sold out" : notUser ? "Only users can book tickets" : "";

  const onSubmit = async ({ quantity }) => {
    setSubmitting(true);
    try {
      const res = await apiFetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify({ ticketId: ticket._id, quantity: Number(quantity) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Booking failed");
      toast.success("Booking request sent! Status: pending");
      reset();
      setOpen(false);
      router.push("/dashboard/user/booked-tickets");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const cell = (v, l) => (
    <div className="rounded-xl border border-gray-800 bg-gray-900 px-3 py-3 text-center">
      <div className="text-xl font-black text-white">{String(v).padStart(2, "0")}</div>
      <div className="text-[10px] uppercase tracking-wider text-gray-500">{l}</div>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-gray-800 bg-gray-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {ticket.image ? <img src={ticket.image} alt={ticket.title} className="h-full max-h-[460px] min-h-[300px] w-full object-cover" /> : <div className="flex h-72 items-center justify-center text-gray-500">No image</div>}
        </div>

        <div className="space-y-5">
          <span className="inline-block rounded-lg border border-blue-500/30 bg-blue-600/10 px-3 py-1 text-xs font-bold text-blue-400">{ticket.transportType}</span>
          <h1 className="text-3xl font-black tracking-tight text-white">{ticket.title}</h1>

          <p className="flex items-center gap-3 text-lg font-semibold text-gray-200">
            {ticket.from} <FaArrowRight size={14} className="text-blue-500" /> {ticket.to}
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
              <p className="text-xs text-gray-500">Price per unit</p>
              <p className="text-2xl font-black text-white">৳{Number(ticket.price).toLocaleString()}</p>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
              <p className="text-xs text-gray-500">Available quantity</p>
              <p className="text-2xl font-black text-white">{ticket.quantity}</p>
            </div>
            <div className="col-span-2 rounded-xl border border-gray-800 bg-gray-950 p-4">
              <p className="text-xs text-gray-500">Departure</p>
              <p className="font-bold text-white">{formatDeparture(ticket.departureDateTime)}</p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">Perks</p>
            <div className="flex flex-wrap gap-2">
              {(ticket.perks || []).length ? ticket.perks.map((p) => (
                <span key={p} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-800 bg-gray-900 px-3 py-1 text-xs text-gray-300"><FaCheck size={9} className="text-blue-500" />{p}</span>
              )) : <span className="text-xs text-gray-500">No extra perks</span>}
            </div>
          </div>

          <p className="flex items-center gap-2 text-xs text-gray-400"><FaUser size={11} /> Operated by <b className="text-white">{ticket.vendorName}</b></p>

          {/* Countdown */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">Departs in</p>
            {departed ? (
              <p className="rounded-xl border border-red-900/50 bg-red-950/30 p-3 text-center text-sm font-semibold text-red-400">Departure time has passed</p>
            ) : (
              <div className="grid grid-cols-4 gap-2">{cell(timeLeft.d, "Days")}{cell(timeLeft.h, "Hours")}{cell(timeLeft.m, "Mins")}{cell(timeLeft.s, "Secs")}</div>
            )}
          </div>

          <button
            disabled={disabled}
            onClick={() => setOpen(true)}
            className="keep-white w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold shadow-lg shadow-blue-900/30 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {disabled ? reason : "Book Now"}
          </button>
        </div>
      </div>

      {/* Booking modal */}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4" onClick={() => setOpen(false)}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-950 p-6 shadow-2xl">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-black text-white">Book tickets</h3>
                <p className="text-xs text-gray-500">{ticket.title}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="text-gray-400 hover:text-white"><FaTimes /></button>
            </div>

            <label className="mb-1 block text-xs font-semibold text-gray-400">Quantity (max {ticket.quantity})</label>
            <input
              type="number"
              defaultValue={1}
              className="w-full rounded-xl border border-gray-800 bg-gray-900 px-4 py-3 text-sm text-white focus:border-blue-500 focus:outline-none"
              {...register("quantity", {
                required: "Quantity is required",
                min: { value: 1, message: "Minimum quantity is 1" },
                max: { value: Number(ticket.quantity), message: `Only ${ticket.quantity} tickets available` },
                validate: (v) => Number.isInteger(Number(v)) || "Quantity must be a whole number",
              })}
            />
            {errors.quantity && <p className="mt-1 text-xs text-red-400">{errors.quantity.message}</p>}

            <div className="mt-5 flex gap-3">
              <button type="button" onClick={() => setOpen(false)} className="flex-1 rounded-xl border border-gray-800 py-3 text-sm font-semibold text-gray-300">Cancel</button>
              <button type="submit" disabled={submitting} className="keep-white flex-1 rounded-xl bg-blue-600 py-3 text-sm font-bold hover:bg-blue-500 disabled:opacity-50">
                {submitting ? "Booking..." : "Confirm Booking"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default function TicketDetailsPage() {
  return (
    <RoleGuard>
      <Details />
    </RoleGuard>
  );
}
