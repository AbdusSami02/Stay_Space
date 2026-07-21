import { Link } from "react-router-dom";

export default function Login() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold text-slate-900">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-600">
            Log in to access your bookings and manage your stays.
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#2C5EAD] focus:ring-2 focus:ring-[#2C5EAD]/20"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#2C5EAD] focus:ring-2 focus:ring-[#2C5EAD]/20"
            />
          </div>

          <div className="flex items-center justify-between text-sm text-slate-600">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-[#2C5EAD] focus:ring-[#2C5EAD]" />
              Remember me
            </label>
            <Link to="/" className="font-medium text-[#2C5EAD] hover:text-[#1b4f8f]">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#2C5EAD] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#25509a]"
          >
            Log in
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-600">
          Don’t have an account?{' '}
          <Link to="/" className="font-medium text-[#2C5EAD] hover:text-[#1b4f8f]">
            Sign up
          </Link>
        </div>
      </div>
    </main>
  );
}
