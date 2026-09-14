import { Link, Outlet } from "react-router"

export default function AuthLayout() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8">
      <section className="w-full max-w-md">
        <Link to="/login" className="mb-8 block text-center text-2xl font-bold tracking-tight text-slate-900">
          Resolve<span className="text-blue-600">BR</span>
        </Link>
        <Outlet />
      </section>
    </main>
  )
}
