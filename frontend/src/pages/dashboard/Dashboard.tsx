import { ClipboardList, CircleCheck, Clock3, FilePlus2, Plus, Siren } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "@/contexts/AuthContext";
import { useDashboard } from "@/hooks/useDashboard";
import StatCard from "@/components/dashboard/StatCard";
import RecentOccurrences from "@/components/dashboard/RecentOccurrences";

export default function Dashboard() {
  const { user } = useAuth();
  const { summary, recentOccurrences, isLoading, isError, refetch } = useDashboard();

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

      {isError && (
        <div role="alert" className="flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-700">
          <span>Não foi possível carregar o resumo.</span>
          <button type="button" onClick={() => void refetch()} className="font-semibold underline">
            Tentar novamente
          </button>
        </div>
      )}

      <section aria-label="Resumo das ocorrências" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total de ocorrências" value={isLoading ? 0 : summary?.total ?? 0} icon={ClipboardList} tone="blue" />
        <StatCard label="Abertas" value={isLoading ? 0 : summary?.open ?? 0} icon={Siren} tone="amber" />
        <StatCard label="Em andamento" value={isLoading ? 0 : summary?.inProgress ?? 0} icon={Clock3} tone="violet" />
        <StatCard label="Resolvidas" value={isLoading ? 0 : summary?.resolved ?? 0} icon={CircleCheck} tone="emerald" />
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        {isLoading ? (
          <div className="rounded-xl border bg-white p-8 text-center text-sm text-slate-500">Carregando ocorrências...</div>
        ) : (
          <RecentOccurrences occurrences={recentOccurrences} />
        )}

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

}
