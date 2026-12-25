import AdvertisementSection from "@/components/AdvertisementSection";
import HeroSlider from "@/components/HeroSlider";
import LatestTickets from "@/components/LatestTickets";
import { Shield, Clock, Compass, Headphones } from "@gravity-ui/icons";

const popularRoutes = [
  {
    title: "Dhaka ⇄ Sylhet",
    desc: "Most traveled corporate and leisure corridor.",
    count: "45+ Daily Trips",
  },
  {
    title: "Dhaka ⇄ Cox's Bazar",
    desc: "Direct overnight sleeper coaches to the beach.",
    count: "30+ Daily Trips",
  },
  {
    title: "Chittagong ⇄ Bandarban",
    desc: "Scenic mountain getaways with expert drivers.",
    count: "20+ Daily Trips",
  },
];


export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 px-4 py-8 sm:px-6 lg:px-12">
      <HeroSlider />
      <AdvertisementSection />
      <LatestTickets />

     
      <section className="space-y-6">
        <div>
          <div className="mb-1 text-xs font-bold uppercase tracking-wider text-blue-500">
            High Demand
          </div>

          <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            Popular Routes
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {popularRoutes.map((route, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-gray-800 bg-gray-950 p-6"
            >
              <div>
                <h3 className="text-lg font-bold text-white">
                  {route.title}
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                  {route.desc}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-blue-400">
                <Compass width={14} height={14} />

                <span>{route.count}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-gray-800 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 p-8 sm:p-12">
        <div className="mb-8 max-w-xl">
          <div className="mb-1 text-xs font-bold uppercase tracking-wider text-blue-500">
            Reliability Assured
          </div>

          <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            Why Travel With TicketNest?
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {/* Verified Tickets */}
          <div className="space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-600/10 text-blue-400">
              <Shield width={20} height={20} />
            </div>

            <h3 className="text-base font-bold text-white">
              100% Verified Tickets
            </h3>

            <p className="text-xs text-gray-400">
              All transport operators are authenticated
              directly by platform admin to ensure safety.
            </p>
          </div>

          {/* Instant Booking */}
          <div className="space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-600/10 text-blue-400">
              <Clock width={20} height={20} />
            </div>

            <h3 className="text-base font-bold text-white">
              Instant Booking
            </h3>

            <p className="text-xs text-gray-400">
              Secure your seats in seconds with smooth,
              lightning-fast digital booking workflows.
            </p>
          </div>

          {/* Support */}
          <div className="space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-600/10 text-blue-400">
              <Headphones width={20} height={20} />
            </div>

            <h3 className="text-base font-bold text-white">
              24/7 Support
            </h3>

            <p className="text-xs text-gray-400">
              Dedicated help desk assistance for
              cancellations, schedule updates, and customer
              inquiries.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
