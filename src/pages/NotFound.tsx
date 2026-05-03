import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold text-hospital-700">404</p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-slate-900">Page not found</h1>
      <p className="mt-4 text-slate-600">
        The page may have moved. Try the home page or our departments directory.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          to="/"
          className="rounded-xl bg-hospital-600 px-5 py-3 text-sm font-semibold text-white hover:bg-hospital-700"
        >
          Home
        </Link>
        <Link
          to="/departments"
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Departments
        </Link>
      </div>
    </div>
  )
}
