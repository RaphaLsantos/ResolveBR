import {
  ClipboardList,
  CircleCheck,
  Clock3,
  FilePlus2,
  Plus,
  Siren,
} from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "@/contexts/AuthContext";
import { dashboardSummary, recentOccurrences } from "@/mocks/dashboard";
import StatCard from "@/components/dashboard/StatCard";
import RecentOccurrences from "@/components/dashboard/RecentOccurrences";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-blue-600">Visão geral</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Olá, {user?.name.split(" ")[0] ?? "usuário"}!
          </h1>
          <p className="mt-2 text-slate-600">
            Acompanhe suas solicitações e ajude a melhorar a sua cidade.
          </p>
        </div>
        <Link
          to="/occurrences/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          <Plus className="size-4" aria-hidden="true" />
          Nova ocorrência
        </Link>
      </div>
      <section
        aria-label="Resumo das ocorrências"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Total de ocorrências"
          value={dashboardSummary.total}
          icon={ClipboardList}
          tone="blue"
        />
        <StatCard
          label="Abertas"
          value={dashboardSummary.open}
          icon={Siren}
          tone="amber"
        />
        <StatCard
          label="Em andamento"
          value={dashboardSummary.inProgress}
          icon={Clock3}
          tone="violet"
        />
        <StatCard
          label="Resolvidas"
          value={dashboardSummary.resolved}
          icon={CircleCheck}
          tone="emerald"
        />
      </section>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <RecentOccurrences occurrences={recentOccurrences} />
        <aside className="rounded-xl border bg-blue-600 p-6 text-white shadow-sm">
          <FilePlus2 className="size-8 text-blue-100" aria-hidden="true" />
          <h2 className="mt-5 text-lg font-semibold">Viu um problema?</h2>
          <p className="mt-2 text-sm leading-6 text-blue-100">
            Registre uma ocorrência e acompanhe a resolução pelo ResolveBR.
          </p>
          <Link
            to="/occurrences/new"
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Registrar agora
          </Link>
        </aside>
      </div>
    </div>
  );
}
