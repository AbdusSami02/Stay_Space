import React from "react";
import { Link } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Curated Stays",
    description:
      "Handpicked apartments and homes vetted for comfort, design, and location.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Flexible Booking",
    description:
      "Short- and long-term options with easy cancellations and date changes.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3M3 11h18M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "24/7 Local Support",
    description:
      "Local teams available round-the-clock to help with check-ins and issues.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636A9 9 0 105.636 18.364 9 9 0 0018.364 5.636zM12 7v5l3 3" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Verified Hosts",
    description:
      "Hosts are verified and reviewed so you can book with confidence.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5s-3 1.343-3 3 1.343 3 3 3zM21 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold">Our Services</h1>
          <p className="mt-2 text-lg text-slate-600">What we provide to make your stay exceptional</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.id} className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-700">
                  {s.icon}
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">{s.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/stays" className="inline-flex items-center rounded-md bg-[#2C5EAD] px-4 py-2 text-white hover:bg-[#25509a]">
            Browse stays
          </Link>
        </div>
      </div>
    </main>
  );
}
