"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import Spinner from "@/components/Spinner";

export default function TransactionHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch("/api/payments/user")
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.message);
        setPayments(d.payments || []);
      })
      .catch((e) => toast.error(e.message || "Failed to load transactions"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div>
      <h1 className="text-3xl font-black text-white">Transaction History</h1>
      <p className="mb-8 mt-2 text-sm text-gray-400">All your Stripe payments in one place.</p>

      <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-gray-950">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-gray-800 bg-gray-900 text-xs uppercase tracking-wider text-gray-400">
            <tr>
              <th className="px-5 py-4">Transaction ID</th>
              <th className="px-5 py-4">Ticket Title</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Payment Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {payments.length === 0 ? (
              <tr><td colSpan={4} className="px-5 py-12 text-center text-gray-500">No transactions yet.</td></tr>
            ) : (
              payments.map((p) => (
                <tr key={p._id} className="text-gray-300 hover:bg-gray-900/60">
                  <td className="px-5 py-4 font-mono text-xs">{p.transactionId}</td>
                  <td className="px-5 py-4 font-medium text-white">{p.ticketTitle}</td>
                  <td className="px-5 py-4 font-bold text-green-500">৳{Number(p.amount).toLocaleString()}</td>
                  <td className="px-5 py-4">{new Date(p.paymentDate).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
