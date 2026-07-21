import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/95 text-slate-700 shadow-inner">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">StaySpace</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
              Curated stays, local support, and flexible booking for every trip.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">Explore</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>
                  <Link to="/" className="transition hover:text-slate-900">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/stays" className="transition hover:text-slate-900">
                    Stays
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition hover:text-slate-900">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/reviews" className="transition hover:text-slate-900">
                    Reviews
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">Support</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>help@stayspace.com</li>
                <li>+1 (555) 123-4567</li>
                <li>24/7 local support</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} StaySpace. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
            <Link to="/terms" className="transition hover:text-slate-900">
              Terms
            </Link>
            <Link to="/privacy" className="transition hover:text-slate-900">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
