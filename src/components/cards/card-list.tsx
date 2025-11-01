"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { useRouter } from "next/navigation";
import { CardPreview } from "@/components/cards/card-preview";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useDebounce } from "@/hooks/use-debounce";
import type { CardListResponse } from "@/types/cards";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function CardList() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(9);
  const [sortBy, setSortBy] = useState<"createdAt" | "fullName" | "companyName">("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [search, setSearch] = useState("");
  const [company, setCompany] = useState("");
  const [tag, setTag] = useState("");

  const debouncedSearch = useDebounce(search);

  const params = new URLSearchParams({
    page: page.toString(),
    pageSize: pageSize.toString(),
    sortBy,
    sortDir,
  });

  if (debouncedSearch) params.set("search", debouncedSearch);
  if (company) params.set("company", company);
  if (tag) params.set("tag", tag);

  const { data, isLoading, error, mutate } = useSWR<CardListResponse>(
    `/api/cards?${params.toString()}`,
    fetcher,
    {
      keepPreviousData: true,
    },
  );

  const cards = data?.cards ?? [];
  const totalPages = data?.totalPages ?? 1;

  const tags = useMemo(() => {
    const map = new Map<string, number>();
    (data?.cards ?? []).forEach((card) => {
      card.tags.forEach((t) => map.set(t, (map.get(t) ?? 0) + 1));
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [data?.cards]);

  const isEmpty = !isLoading && cards.length === 0;

  return (
    <div className="space-y-8">
      <section className="glass-panel rounded-3xl p-6">
        <div className="grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Freeword search</label>
            <Input
              placeholder="Search names, companies, emails, notes..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              className="mt-2 h-12 border-slate-600/70"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Sort</label>
            <div className="mt-2 grid grid-cols-[1fr_auto] gap-3">
              <select
                className="rounded-xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-slate-100"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value as typeof sortBy);
                  setPage(1);
                }}
              >
                <option value="createdAt">Newest first</option>
                <option value="fullName">Alphabetical</option>
                <option value="companyName">Company</option>
              </select>
              <button
                type="button"
                className="rounded-xl border border-slate-700/60 bg-slate-900/70 px-3 text-sm text-slate-200 hover:border-cyan-400/60"
                onClick={() => {
                  setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
                  setPage(1);
                }}
              >
                {sortDir === "asc" ? "Asc" : "Desc"}
              </button>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Company</label>
              <select
                className="mt-2 w-full rounded-xl border border-slate-700/60 bg-slate-950/60 px-4 py-3 text-sm text-slate-100"
                value={company}
                onChange={(event) => {
                  setCompany(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">All companies</option>
                {data?.companies?.map((entry) =>
                  entry.name ? (
                    <option key={entry.name} value={entry.name}>
                      {entry.name} ({entry.count})
                    </option>
                  ) : null,
                )}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Tag filters</label>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={tag ? "ghost" : "secondary"}
                  size="sm"
                  onClick={() => {
                    setTag("");
                    setPage(1);
                  }}
                >
                  All
                </Button>
                {tags.map((entry) => (
                  <Button
                    key={entry.name}
                    variant={tag === entry.name ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => {
                      setTag((prev) => (prev === entry.name ? "" : entry.name));
                      setPage(1);
                    }}
                  >
                    #{entry.name}
                    <span className="ml-2 rounded-full bg-black/40 px-2 text-xs">{entry.count}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {error ? (
        <div className="glass-panel rounded-3xl p-10 text-center text-rose-300">
          Something glitched while loading your cards. <button onClick={() => mutate()}>Retry</button>
        </div>
      ) : null}

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size={48} />
        </div>
      ) : null}

      {isEmpty ? (
        <div className="glass-panel rounded-3xl p-16 text-center">
          <h3 className="text-2xl font-semibold text-white">No cards yet</h3>
          <p className="mt-3 text-sm text-slate-300">
            Capture your first card with the camera register or upload gallery to populate your vault.
          </p>
          <div className="mt-8 flex justify-center">
            <Button onClick={() => router.push("/cards/new")}>Register a card</Button>
          </div>
        </div>
      ) : null}

      {!isLoading && cards.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <CardPreview key={card.id} card={card} onClick={() => router.push(`/cards/${card.id}`)} />
          ))}
        </div>
      ) : null}

      {!isEmpty && cards.length > 0 ? (
        <div className="flex items-center justify-between rounded-2xl border border-slate-800/60 bg-slate-950/60 px-6 py-4">
          <div className="text-sm text-slate-400">
            Page {page} of {totalPages}
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page === 1}
            >
              Prev
            </Button>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              {Array.from({ length: totalPages }, (_, index) => index + 1)
                .slice(Math.max(0, page - 3), page + 2)
                .map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={`rounded-full px-3 py-1 ${
                      pageNumber === page ? "bg-cyan-500/60 text-white" : "bg-slate-800/70 text-slate-300"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={page === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
