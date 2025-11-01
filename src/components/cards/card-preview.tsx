"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn, formatDate } from "@/lib/utils";
import type { CardRecord } from "@/types/cards";

interface CardPreviewProps {
  card: CardRecord;
  className?: string;
  onClick?: () => void;
}

const gradients = [
  "from-cyan-500 via-blue-500 to-fuchsia-500",
  "from-emerald-500 via-cyan-500 to-blue-600",
  "from-amber-400 via-fuchsia-500 to-purple-600",
  "from-sky-500 via-blue-500 to-indigo-500",
];

export function CardPreview({ card, onClick, className }: CardPreviewProps) {
  const gradient = gradients[Math.abs(hash(card.id)) % gradients.length];
  const primaryImage = card.images[0];

  return (
    <motion.article
      layout
      whileHover={{ translateY: -6 }}
      className={cn(
        "glass-panel group cursor-pointer overflow-hidden rounded-[2rem] border border-slate-700/60 shadow-[0_35px_80px_rgba(6,182,212,0.25)]",
        className,
      )}
      onClick={onClick}
    >
      <div className="relative">
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-70", ` ${gradient}`)} />
        <div className="relative flex h-56 flex-col justify-between p-6">
          <div>
            <Badge tone="amber" className="bg-white/10 text-white">
              {card.companyName || "Independent"}
            </Badge>
            <h3 className="mt-4 text-2xl font-semibold text-white">{card.fullName}</h3>
            {card.jobTitle ? <p className="text-sm text-slate-100/80">{card.jobTitle}</p> : null}
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-900">
            {card.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full bg-white/80 px-3 py-1 font-medium text-slate-900">
                #{tag}
              </span>
            ))}
            {card.tags.length === 0 ? <span className="rounded-full bg-white/40 px-3 py-1 text-slate-900/70">No tags</span> : null}
          </div>
        </div>
      </div>
      <div className="relative border-t border-slate-700/50 bg-slate-950/70 p-6">
        <div className="flex items-center gap-4">
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={`${card.fullName} card`}
              width={80}
              height={80}
              unoptimized
              className="h-20 w-20 rounded-2xl border border-slate-700/50 object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-dashed border-slate-600/60 text-xs text-slate-500">
              No image
            </div>
          )}
          <div className="space-y-1 text-sm text-slate-300">
            {card.email ? <div className="font-medium text-cyan-300">{card.email}</div> : null}
            {card.phone ? <div>{card.phone}</div> : null}
            <div className="text-xs text-slate-500">Updated {formatDate(card.updatedAt)}</div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function hash(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = Math.imul(31, h) + value.charCodeAt(i);
  }
  return h;
}
