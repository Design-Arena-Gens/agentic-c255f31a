"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CardPreview } from "@/components/cards/card-preview";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { CardRecord } from "@/types/cards";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";

export default function CardSearchPage() {
  const router = useRouter();
  const [filters, setFilters] = useState({
    search: "",
    name: "",
    company: "",
    email: "",
    tag: "",
    createdAfter: "",
    createdBefore: "",
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CardRecord[]>([]);
  const [searched, setSearched] = useState(false);

  function update(key: keyof typeof filters, value: string) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSearch(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setSearched(true);

    try {
      const params = new URLSearchParams();
      params.set("page", "1");
      params.set("pageSize", "30");
      params.set("sortBy", "createdAt");
      params.set("sortDir", "desc");

      (Object.keys(filters) as (keyof typeof filters)[]).forEach((key) => {
        const value = filters[key]?.trim();
        if (value) params.set(key, value);
      });

      const response = await fetch(`/api/cards?${params.toString()}`);
      const data = await response.json();
      if (!response.ok) {
        toast.error("Search failed");
        return;
      }
      setResults(data.cards as CardRecord[]);
    } catch (error) {
      console.error(error);
      toast.error("Unexpected error running search");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Card search</p>
        <h1 className="text-3xl font-semibold text-white">Deep discovery</h1>
        <p className="text-sm text-slate-300">
          Combine freeword search with precision filters to surface the exact card you need.
        </p>
      </header>

      <form onSubmit={handleSearch} className="glass-panel grid gap-6 rounded-3xl p-6 lg:grid-cols-3">
        <div className="lg:col-span-3">
          <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Freeword search</label>
          <Input
            className="mt-2"
            value={filters.search}
            onChange={(event) => update("search", event.target.value)}
            placeholder="keywords across names, companies, notes, tags"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Name</label>
          <Input
            className="mt-2"
            value={filters.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Nova"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Company</label>
          <Input
            className="mt-2"
            value={filters.company}
            onChange={(event) => update("company", event.target.value)}
            placeholder="Aurora"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Email</label>
          <Input
            className="mt-2"
            value={filters.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="@domain"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Tag</label>
          <Input
            className="mt-2"
            value={filters.tag}
            onChange={(event) => update("tag", event.target.value)}
            placeholder="vip"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Created after</label>
          <Input
            type="date"
            className="mt-2"
            value={filters.createdAfter}
            onChange={(event) => update("createdAfter", event.target.value)}
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.4em] text-slate-400">Created before</label>
          <Input
            type="date"
            className="mt-2"
            value={filters.createdBefore}
            onChange={(event) => update("createdBefore", event.target.value)}
          />
        </div>

        <div className="lg:col-span-3 flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setFilters({ search: "", name: "", company: "", email: "", tag: "", createdAfter: "", createdBefore: "" });
              setResults([]);
              setSearched(false);
            }}
          >
            Reset
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Scanning..." : "Run search"}
          </Button>
        </div>
      </form>

      {loading ? (
        <div className="flex justify-center py-12">
          <Spinner size={48} />
        </div>
      ) : null}

      {!loading && searched && results.length === 0 ? (
        <div className="glass-panel rounded-3xl p-16 text-center text-slate-300">
          No cards matched your filters. Tweak your search criteria and try again.
        </div>
      ) : null}

      {results.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {results.map((card) => (
            <CardPreview key={card.id} card={card} onClick={() => router.push(`/cards/${card.id}`)} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
