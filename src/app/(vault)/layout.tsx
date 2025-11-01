import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";
import { Badge } from "@/components/ui/badge";

export default async function VaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-6 py-10 lg:px-10">
      <header className="glass-panel flex flex-col gap-4 rounded-3xl px-6 py-5 shadow-[0_35px_80px_rgba(6,182,212,0.25)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Link href="/cards" className="text-2xl font-semibold text-white">
              Aurora Card Vault
            </Link>
            <Badge tone="cyan">Live</Badge>
          </div>
          <p className="text-sm text-slate-300">Curate, analyze, and evolve every captured card.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium text-white">{user.name}</p>
            <p className="text-xs text-slate-400">{user.email}</p>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-cyan-400/80 to-fuchsia-500/70 shadow-lg shadow-cyan-500/40" />
          <LogoutButton />
        </div>
      </header>
      <nav className="grid gap-3 sm:grid-cols-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="glass-panel group relative overflow-hidden rounded-2xl p-4 transition hover:bg-slate-900/70"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-fuchsia-500/20 opacity-0 transition group-hover:opacity-100" />
            <div className="relative">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.kicker}</p>
              <h2 className="mt-2 text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-1 text-sm text-slate-300">{item.description}</p>
            </div>
          </Link>
        ))}
      </nav>
      <section className="flex-1 pb-16">{children}</section>
    </div>
  );
}

const navItems = [
  {
    href: "/cards",
    kicker: "List",
    title: "Browse & filter",
    description: "Search, sort, and deep-filter your captured cards.",
  },
  {
    href: "/cards/new",
    kicker: "Capture",
    title: "Register new card",
    description: "Use camera or uploads, then inspect before saving.",
  },
  {
    href: "/cards/search",
    kicker: "Discovery",
    title: "Advanced search",
    description: "Mix freeword and precise filters for instant lookup.",
  },
];
