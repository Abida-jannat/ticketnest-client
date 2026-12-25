"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const commons = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=1600`;

const slides = [
  {
    image: commons("BRTC_Ashok_Leyland_Titan_double-decker_%2824978609280%29.jpg"),
    tag: "Bus Tickets",
    title: "From Dhaka's double-deckers to AC coaches",
    text: "Book city and intercity buses from trusted Bangladeshi operators – Dhaka to Sylhet, Chattogram and beyond.",
  },
  {
    image: commons("Upobon_Express.jpg"),
    tag: "Train Tickets",
    title: "Ride Bangladesh Railway, stress free",
    text: "Pick your intercity train, choose your seats and pay securely in a few clicks.",
  },
  {
    image: commons("Large_launches_waiting_at_Sadarghat_on_the_Buriganga_River.jpg"),
    tag: "Launch Tickets",
    title: "Overnight launches from Sadarghat",
    text: "Sail the rivers of Bangladesh in comfort – cabins and deck tickets in one place.",
  },
];

export default function HeroSlider() {
  return (
    <section className="overflow-hidden rounded-3xl border border-gray-800 shadow-2xl">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        loop
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="h-[420px] sm:h-[480px]"
      >
        {slides.map((s) => (
          <SwiperSlide key={s.title}>
            <div className="keep-white relative h-full w-full">
              <img src={s.image} alt={s.title} className="absolute inset-0 h-full w-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
              <div className="relative flex h-full max-w-2xl flex-col justify-center gap-4 px-8 sm:px-14">
                <span className="w-fit rounded-full border border-blue-400/40 bg-blue-600/30 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  {s.tag}
                </span>
                <h1 className="text-3xl font-black leading-tight sm:text-5xl">{s.title}</h1>
                <p className="text-sm text-gray-200 sm:text-base">{s.text}</p>
                <div className="flex gap-3">
                  <Link href="/tickets" className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold shadow-lg shadow-blue-600/30 transition hover:bg-blue-500">
                    Explore All Tickets
                  </Link>
                </div>
              </div>
              <span className="absolute bottom-3 right-4 text-[10px] text-white/60">Photo: Wikimedia Commons</span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
