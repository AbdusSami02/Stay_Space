import { useState } from "react";
import { Link } from "react-router-dom";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Stays", path: "/stays" },
  { name: "Reviews", path: "/reviews" },
  { name: "Services", path: "/services" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
       <Link to="/" className="flex items-center gap-2 font-semibold text-[#2C5EAD]">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2C5EAD] text-sm font-bold text-white shadow-sm">
            <img src="./public/globe.jpg" alt="" />
          </div>
          <span className="text-xl font-semibold tracking-tight">StaySpace</span>
        </Link>

        <div className="hidden flex-1 items-center justify-center md:flex">
          <div className="flex items-center gap-6 rounded-full border border-gray-200 bg-white px-5 py-2 shadow-sm">
            {navItems.map((item) => (
  <Link
    key={item.name}
    to={item.path}
    className="text-sm font-medium transition hover:text-[#2C5EAD]"
  >
    {item.name}
  </Link>
))}
          </div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-black transition hover:border-[#2C5EAD] hover:text-[#2C5EAD]"
          >
            Log in
          </Link>
          <Link
            to="/stays"
            className="rounded-full bg-[#2C5EAD] px-4 py-2 text-sm font-medium text-white"
          >
            Book Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-full border border-gray-200 p-2 text- transition hover:border-[#2C5EAD] hover:text-[#2C5EAD] md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 shadow-sm md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
               <Link
    key={item.name}
    to={item.path}
    className="text-sm font-medium transition hover:text-[#2C5EAD]"
  >
    {item.name}
  </Link>
            ))}
            <Link
              to="/login"
              className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-black transition hover:border-[#2C5EAD] hover:text-[#2C5EAD]"
            >
              Log in
            </Link>
            <Link
              to="/stays"
              className="rounded-full bg-[#2C5EAD] px-4 py-2 text-sm font-medium text-white"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
