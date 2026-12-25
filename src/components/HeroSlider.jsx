"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaBus, FaTrain, FaShip, FaShieldAlt, FaLock, FaArrowRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";

// Photos: Wikimedia Commons (Bangladesh). See README for credits.
const commons = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=1400`;

const slides = [
  {
    image: commons("BRTC_Ashok_Leyland_Titan_double-decker_%2824978609280%29.jpg"),
    icon: FaBus,
    tag: "Bus Tickets",
    title: "Book your bus journey",
    accent: "across Bangladesh",
    text: "City and intercity buses from trusted operators. Pick your route, send a request and pay online.",
    chip: "Dhaka → Sylhet",
  },
  {
    image: commons("Upobon_Express.jpg"),
    icon: FaTrain,
    tag: "Train Tickets",
    title: "Ride Bangladesh Railway",
    accent: "stress free",
    text: "Choose your intercity train, book your seats and keep your e-ticket as a PDF.",
    chip: "Dhaka → Chattogram",
  },
  {
    image: commons("Large_launches_waiting_at_Sadarghat_on_the_Buriganga_River.jpg"),
    icon: FaShip,
    tag: "Launch Tickets",
    title: "Sail the rivers",
    accent: "from Sadarghat",
    text: "Overnight launches to the south, with cabin and deck tickets in one place.",
    chip: "Dhaka → Barishal",
  },
];

export default function HeroSlider() {
  return (
    <section className="overflow-hidden rounded-3xl border border-gray-800 bg-gray-950 shadow-xl">
      <Swiper
        modules={[Autoplay, Pagination]}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="[&_.swiper-pagination-bullet]:!bg-gray-500 [&_.swiper-pagination-bullet-active]:!bg-blue-500"
      >
        {slides.map((s) => {
          const Icon = s.icon;
          return (
            <SwiperSlide key={s.title}>
              <div className="grid items-center gap-8 p-6 pb-14 sm:p-10 sm:pb-14 lg:grid-cols-2 lg:gap-12 lg:p-14 lg:pb-16">
                {/* Photo (shown first on mobile) */}
                <div className="relative order-1 h-56 overflow-hidden rounded-2xl sm:h-72 lg:order-2 lg:h-[380px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={s.title} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                  <span className="keep-white absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
                    <Icon size={12} /> {s.chip}
                  </span>
                  <span className="absolute bottom-3 right-3 text-[10px] text-white/70">Photo: Wikimedia Commons</span>
                </div>

                {/* Text */}
                <div className="order-2 lg:order-1">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-400">
                    <Icon size={12} /> {s.tag}
                  </span>

                  <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
                    {s.title} <span className="text-blue-500">{s.accent}</span>
                  </h1>

                  <p className="mt-4 max-w-md text-sm leading-7 text-gray-400 sm:text-base">{s.text}</p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href="/tickets"
                      className="keep-white inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
                    >
                      Explore All Tickets <FaArrowRight size={12} />
                    </Link>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-400">
                    <span className="inline-flex items-center gap-2"><FaShieldAlt className="text-blue-500" /> Admin verified tickets</span>
                    <span className="inline-flex items-center gap-2"><FaLock className="text-blue-500" /> Secure Stripe payments</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}