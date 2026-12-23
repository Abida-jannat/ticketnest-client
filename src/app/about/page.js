export const metadata = { title: "About | TicketNest" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="mb-1 text-xs font-bold uppercase tracking-wider text-blue-500">About us</div>
      <h1 className="text-3xl font-black text-white">Travel booking, made simple</h1>
      <p className="mt-4 text-sm leading-7 text-gray-400">
        TicketNest connects travellers with trusted transport vendors. Discover bus, train, launch and flight tickets, send a booking request,
        and pay securely with Stripe once the vendor accepts it.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {[
          ["Verified vendors", "Every ticket is reviewed and approved by our admin team before it goes live."],
          ["Secure payments", "Payments are processed by Stripe – we never store your card details."],
          ["Real-time availability", "Quantities update automatically after every successful payment."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-gray-800 bg-gray-950 p-6">
            <h3 className="font-bold text-white">{t}</h3>
            <p className="mt-2 text-xs leading-6 text-gray-400">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}