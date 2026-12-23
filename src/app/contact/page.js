export const metadata = { title: "Contact Us | TicketNest" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="mb-1 text-xs font-bold uppercase tracking-wider text-blue-500">Contact</div>
      <h1 className="text-3xl font-black text-white">We&apos;d love to hear from you</h1>
      <p className="mt-4 text-sm text-gray-400">Questions about a booking, a refund or becoming a vendor? Reach us through any channel below.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {[
          ["Email", "support@ticketnest.com", "mailto:support@ticketnest.com"],
          ["Phone", "+880 1700 000000", "tel:+8801700000000"],
          ["Facebook", "facebook.com/ticketnest", "https://facebook.com"],
        ].map(([t, v, h]) => (
          <a key={t} href={h} className="rounded-2xl border border-gray-800 bg-gray-950 p-6 transition hover:border-blue-500">
            <p className="text-xs text-gray-500">{t}</p>
            <p className="mt-1 font-bold text-white">{v}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
