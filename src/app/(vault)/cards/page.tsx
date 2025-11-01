import { CardList } from "@/components/cards/card-list";

export default function CardsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Vault overview</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Card universe</h1>
        <p className="text-sm text-slate-300">
          Explore every captured card with real-time filters, cinematic previews, and blazing pagination.
        </p>
      </div>
      <CardList />
    </div>
  );
}
