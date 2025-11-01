import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function Home() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/cards");
  }

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center gap-16 px-6 py-16 text-white lg:px-10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_60%)]" />
      <div className="glass-panel relative flex max-w-4xl flex-col items-center gap-10 rounded-[3rem] px-10 py-16 text-center">
        <Badge tone="fuchsia" className="bg-fuchsia-500/10 text-sm uppercase tracking-[0.4em] text-fuchsia-200">
          Card Experience Reinvented
        </Badge>
        <h1 className="text-balance text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Craft, capture, and command every card in a neon-charged vault.
        </h1>
        <p className="max-w-2xl text-balance text-lg text-slate-200">
          Aurora Card Vault turns the chaos of business cards into a dynamic, searchable galaxy. Capture with your
          camera, upload galleries, and slice through your archive with cinematic precision.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="pill" className="text-base">
            <Link href="/register">Launch Your Vault</Link>
          </Button>
          <Button variant="secondary" asChild size="pill" className="text-base">
            <Link href="/login">Access Console</Link>
          </Button>
        </div>
      </div>
      <section className="grid w-full gap-6 lg:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title} className="glass-panel relative overflow-hidden rounded-3xl p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-fuchsia-500/20 opacity-0 transition-opacity duration-300 hover:opacity-100" />
            <div className="relative space-y-4">
              <div className="text-2xl font-semibold text-white">{feature.title}</div>
              <p className="text-sm text-slate-300">{feature.description}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

const features = [
  {
    title: "Capture without compromise",
    description:
      "Activate live camera capture or drop multi-angle uploads. Our AI-ready pipeline keeps every pixel pristine.",
  },
  {
    title: "Hyper-advanced search",
    description:
      "Freeword and deep filter search across names, companies, tags, and notes—served with glowing speed.",
  },
  {
    title: "Review, edit, deploy",
    description:
      "Preview each card in a radiant inspector before saving. Apply themes, tweak data, and publish instantly.",
  },
];
