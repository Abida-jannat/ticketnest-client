"use client";

import { useEffect, useState } from "react";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import { API_URL } from "@/lib/api";
import TicketCard from "@/components/TicketCard";
import Spinner from "@/components/Spinner";

const inputCls =
  "w-full rounded-xl border border-gray-800 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

export default function AllTicketsPage() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const [debounced, setDebounced] = useState({ from: "", to: "" });
  const [data, setData] = useState({ tickets: [], totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // debounce the location search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced({ from, to });
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [from, to]);

  useEffect(() => {
    const params = new URLSearchParams({ page, limit: 9 });
    if (debounced.from) params.set("from", debounced.from);
    if (debounced.to) params.set("to", debounced.to);
    if (type !== "all") params.set("type", type);
    if (sort) params.set("sort", sort);

    let ignore = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loading flag for fetch
    setLoading(true);
    setError("");
    fetch(`${API_URL}/api/tickets/approved?${params}`)
      .then((r) => r.json())
      .then((d) => {
        if (!ignore) {
          if (!d.success) throw new Error(d.message);
          setData(d);
        }
      })
      .catch((e) => !ignore && setError(e.message || "Failed to load tickets"))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [debounced, type, sort, page]);

  const reset = () => {
    setFrom("");
    setTo("");
    setType("all");
    setSort("");
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <div className="mb-1 text-xs font-bold uppercase tracking-wider text-blue-500">Browse</div>
        <h1 className="text-3xl font-black tracking-tight text-white">All Tickets</h1>
        <p className="mt-2 text-sm text-gray-400">Find the perfect trip – bus, train, launch or flight.</p>
      </div>

      {/* Filters */}
      <div className="mb-8 grid gap-3 rounded-2xl border border-gray-800 bg-gray-950 p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <FaMapMarkerAlt className="absolute left-3.5 top-3.5 text-xs text-blue-500" />
          <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="From (e.g. Dhaka)" className={`${inputCls} pl-9`} />
        </div>
        <div className="relative lg:col-span-2">
          <FaSearch className="absolute left-3.5 top-3.5 text-xs text-blue-500" />
          <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="To (e.g. Sylhet)" className={`${inputCls} pl-9`} />
        </div>
        <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} className={inputCls}>
          <option value="all">All transport</option>
          <option value="Bus">Bus</option>
          <option value="Train">Train</option>
          <option value="Launch">Launch</option>
          <option value="Flight">Flight</option>
        </select>
        <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} className={inputCls}>
          <option value="">Sort: Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      <div className="mb-4 flex items-center justify-between text-xs text-gray-400">
        <span>{loading ? "Searching..." : `${data.total} ticket${data.total === 1 ? "" : "s"} found`}</span>
        <button onClick={reset} className="font-semibold text-blue-400 hover:text-blue-300">Reset filters</button>
      </div>

      {loading ? (
        <Spinner />
      ) : error ? (
        <p className="rounded-2xl border border-red-900/50 bg-red-950/30 p-8 text-center text-sm text-red-400">{error}</p>
      ) : data.tickets.length === 0 ? (
        <p className="rounded-2xl border border-gray-800 bg-gray-950 p-12 text-center text-sm text-gray-400">No tickets match your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.tickets.map((t) => (
            <TicketCard key={t._id} ticket={t} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {data.totalPages > 1 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-gray-800 bg-gray-900 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40">Prev</button>
          {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`h-9 w-9 rounded-lg text-xs font-bold ${n === page ? "keep-white bg-blue-600" : "border border-gray-800 bg-gray-900 text-gray-300 hover:border-blue-500"}`}
            >
              {n}
            </button>
          ))}
          <button disabled={page === data.totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-gray-800 bg-gray-900 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40">Next</button>
        </div>
      )}
    </div>
  );
}
