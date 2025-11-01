"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export interface CardDraft {
  fullName: string;
  jobTitle?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: string;
  notes?: string;
  tags: string[];
  colorTheme?: string;
  images: { dataUrl: string; mimeType: string }[];
}

interface CardReviewProps {
  open: boolean;
  draft: CardDraft;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

const themes: Record<string, string> = {
  aurora: "from-cyan-500 via-blue-500 to-fuchsia-500",
  neon: "from-fuchsia-500 via-purple-500 to-indigo-500",
  solar: "from-amber-400 via-orange-500 to-rose-500",
  forest: "from-emerald-500 via-teal-500 to-blue-500",
};

export function CardReview({ open, draft, onClose, onConfirm, loading }: CardReviewProps) {
  const gradient = draft.colorTheme && themes[draft.colorTheme] ? themes[draft.colorTheme] : themes.aurora;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            layout
            className="glass-panel relative grid w-full max-w-5xl grid-cols-1 gap-8 rounded-[3rem] p-8 lg:grid-cols-[1.1fr_0.9fr]"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-700/60">
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80`} />
                <div className="relative flex h-72 flex-col justify-between p-8">
                  <div className="flex items-center gap-3">
                    <Badge tone="amber" className="bg-white/10 text-white">
                      {draft.companyName || "Independent"}
                    </Badge>
                    <span className="text-xs uppercase tracking-[0.4em] text-white/70">Preview</span>
                  </div>
                  <div>
                    <h2 className="text-4xl font-semibold text-white">{draft.fullName}</h2>
                    {draft.jobTitle ? <p className="text-sm text-white/80">{draft.jobTitle}</p> : null}
                  </div>
                  <div className="text-xs text-white/60">Generated {formatDate(new Date())}</div>
                </div>
              </div>
              <div className="rounded-3xl border border-slate-700/60 bg-slate-950/60 p-6 text-sm text-slate-200">
                <div className="grid gap-4 md:grid-cols-2">
                  {draft.email ? <Field label="Email" value={draft.email} /> : null}
                  {draft.phone ? <Field label="Phone" value={draft.phone} /> : null}
                  {draft.website ? <Field label="Website" value={draft.website} /> : null}
                  {draft.address ? <Field label="Address" value={draft.address} /> : null}
                </div>
                {draft.notes ? (
                  <div className="mt-4">
                    <Field label="Notes" value={draft.notes} fullWidth />
                  </div>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  {draft.tags.length > 0 ? (
                    draft.tags.map((tag) => (
                      <Badge key={tag} tone="cyan">
                        #{tag}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">No tags yet</span>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">Captured gallery</h3>
                  <p className="text-xs text-slate-400">Review every angle before saving.</p>
                </div>
                <span className="rounded-full border border-slate-700/60 px-3 py-1 text-xs text-slate-300">
                  {draft.images.length} capture{draft.images.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="grid max-h-[420px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                {draft.images.map((image, index) => (
                  <Image
                    key={`${image.dataUrl}-${index}`}
                    src={image.dataUrl}
                    alt={`Preview capture ${index + 1}`}
                    width={320}
                    height={240}
                    unoptimized
                    className="h-48 w-full rounded-2xl object-cover"
                  />
                ))}
              </div>
              <div className="flex justify-between gap-3 pt-2">
                <Button variant="ghost" onClick={onClose} className="flex-1">
                  Keep editing
                </Button>
                <Button onClick={onConfirm} className="flex-1" disabled={loading}>
                  {loading ? "Saving..." : "Save card"}
                </Button>
              </div>
            </div>
            <Button
              variant="ghost"
              className="absolute right-6 top-6 text-slate-400 hover:text-white"
              onClick={onClose}
            >
              Close
            </Button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Field({ label, value, fullWidth }: { label: string; value: string; fullWidth?: boolean }) {
  return (
    <div className={fullWidth ? "col-span-2" : undefined}>
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</p>
      <p className="mt-1 text-sm text-slate-200">{value}</p>
    </div>
  );
}
