import Link from "next/link";
import { FaBus, FaTrain, FaShip, FaPlane, FaArrowRight, FaCheck, FaRegClock } from "react-icons/fa";

const icon = (type = "") => {
  const t = type.toLowerCase();
  if (t.includes("train")) return <FaTrain size={11} />;
  if (t.includes("launch") || t.includes("ship")) return <FaShip size={11} />;
  if (t.includes("plane") || t.includes("flight")) return <FaPlane size={11} />;
  return <FaBus size={11} />;
};

export const formatDeparture = (d) =>
  new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

export default function TicketCard({ ticket, showRoute = true }) {
  const soldOut = Number(ticket.quantity) <= 0;
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 transition-all hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/20">
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-gray-900">
        {ticket.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={ticket.image} alt={ticket.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-gray-500">No image</div>
        )}
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-gray-800 bg-gray-950/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          {icon(ticket.transportType)} {ticket.transportType}
        </span>
        {soldOut && (
          <span className="keep-white absolute left-3 top-3 rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-bold">Sold out</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 text-base font-bold text-white transition group-hover:text-blue-400">{ticket.title}</h3>

        {showRoute && (
          <p className="mt-1 flex items-center gap-2 text-xs text-gray-400">
            <span className="line-clamp-1">{ticket.from}</span>
            <FaArrowRight size={9} className="shrink-0 text-blue-500" />
            <span className="line-clamp-1">{ticket.to}</span>
          </p>
        )}

        <div className="mt-3 flex items-baseline justify-between">
          <div>
            <span className="text-xl font-black text-white">৳{Number(ticket.price).toLocaleString()}</span>
            <span className="text-[11px] text-gray-500"> / unit</span>
          </div>
          <div className="text-xs font-medium text-gray-400">
            Qty: <span className="font-bold text-white">{ticket.quantity}</span>
          </div>
        </div>

        {ticket.departureDateTime && (
          <p className="mt-2 flex items-center gap-1.5 text-[11px] text-gray-400">
            <FaRegClock size={10} className="text-blue-500" /> {formatDeparture(ticket.departureDateTime)}
          </p>
        )}

        <div className="mt-3 flex min-h-[26px] flex-wrap gap-1">
          {(ticket.perks || []).slice(0, 4).map((perk) => (
            <span key={perk} className="inline-flex items-center gap-1 rounded-md border border-gray-800 bg-gray-900 px-2 py-0.5 text-[10px] text-gray-300">
              <FaCheck size={8} className="text-blue-500" /> {perk}
            </span>
          ))}
        </div>

        <Link
          href={`/tickets/${ticket._id}`}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl border border-gray-800 bg-gray-900 py-2.5 text-xs font-bold text-white transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
        >
          See details <FaArrowRight size={11} />
        </Link>
      </div>
    </div>
  );
}
