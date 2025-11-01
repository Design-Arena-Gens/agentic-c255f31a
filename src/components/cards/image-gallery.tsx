"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface ImageGalleryProps {
  images: { dataUrl: string; mimeType: string }[];
  onRemove: (index: number) => void;
}

export function ImageGallery({ images, onRemove }: ImageGalleryProps) {
  if (images.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-slate-600/70 bg-slate-900/30 text-sm text-slate-500">
        No captures yet. Use the camera or upload zone.
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence>
        {images.map((image, index) => (
          <motion.div
            key={image.dataUrl}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="group relative overflow-hidden rounded-3xl border border-slate-700/60"
          >
            <Image
              src={image.dataUrl}
              alt={`Card capture ${index + 1}`}
              width={320}
              height={240}
              unoptimized
              className="h-48 w-full object-cover"
            />
            <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition group-hover:opacity-100">
              <span className="text-xs text-white/80">Capture {index + 1}</span>
              <Button variant="ghost" size="sm" onClick={() => onRemove(index)}>
                Remove
              </Button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
