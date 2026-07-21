import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import StayGrid from "./StayGrid";
import Globe3DDemo from "./Globe3DDemo";
import Services from "./services";
import Reviews from "./reviews";

const highlights = [
  { value: "4.9/5", label: "Guest rating" },
  { value: "200+", label: "Curated stays" },
  { value: "24/7", label: "Local support" },
];

export default function Home() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f8fbff] via-white to-[#eef5ff]">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(44,94,173,0.14),transparent_35%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(91,183,255,0.16),transparent_30%)]" />

      {/* Hero */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        {/* Left Content */}
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full border border-[#dce9ff] bg-white/80 px-4 py-2 text-sm font-medium text-[#2C5EAD] shadow-sm backdrop-blur">
            <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#2C5EAD]" />

            <TypeAnimation
              sequence={[
                "Premium stays, tailored for every trip.",
                2000,
                "Luxury apartments at affordable prices.",
                2000,
                "Book your perfect vacation stay.",
                2000,
                "Travel with comfort & confidence.",
                2000,
              ]}
              wrapper="span"
              speed={60}
              repeat={Infinity}
              cursor={true}
            />
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            <TypeAnimation
              sequence={[
                "Find a place that feels like home.",
                2500,
                "Discover beautiful apartments.",
                2500,
                "Book unforgettable experiences.",
                2500,
                "Explore the world with StaySpace.",
                2500,
              ]}
              wrapper="span"
              speed={45}
              repeat={Infinity}
              cursor={true}
            />
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Discover cozy apartments, stylish retreats, and handpicked stays
            with flexible booking, verified hosts, and local hospitality.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/stays"
              className="rounded-xl bg-[#2C5EAD] px-6 py-3 font-semibold text-white transition hover:bg-[#244d8f]"
            >
              Explore Stays
            </Link>

           <Link
              to="./services"
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Learn More
             </Link>
          </div>

          {/* Highlights */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-2xl font-bold text-slate-900">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Globe */}
        <div className="hidden lg:flex items-center justify-center">
          <Globe3DDemo />
        </div>
      </div>

      {/* Featured Stays */}
      <div
        id="featured"
        className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
      >
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-slate-900">
            Featured Stays
          </h2>

          <Link
            to="/stays"
            className="font-semibold text-[#2C5EAD] transition hover:underline"
          >
            View All →
          </Link>
        </div>

        <StayGrid limit={6} />
      </div>
      <div>
        <Services />
        <Reviews limit={3} />
      </div>
    </section>
  );
}