"use client";

import { ChangeEvent, useRef } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ImageDropzoneProps {
  onImages: (images: { dataUrl: string; mimeType: string }[]) => void;
}

export function ImageDropzone({ onImages }: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const processed: { dataUrl: string; mimeType: string }[] = [];

    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image")) continue;
      const dataUrl = await readFile(file);
      processed.push({ dataUrl, mimeType: file.type });
    }

    if (processed.length === 0) {
      toast.error("No valid images selected");
      return;
    }

    onImages(processed);
    toast.success(`Added ${processed.length} capture${processed.length > 1 ? "s" : ""}`);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="rounded-3xl border border-dashed border-cyan-500/40 bg-slate-900/40 p-8 text-center">
      <p className="text-sm text-slate-300">
        Drag & drop card imagery or
        <Button
          variant="ghost"
          size="sm"
          className="ml-2 text-cyan-300 hover:text-white"
          onClick={() => inputRef.current?.click()}
        >
          browse files
        </Button>
      </p>
      <p className="mt-2 text-xs text-slate-500">We support multi-angle uploads, up to six per card.</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFiles}
      />
    </div>
  );
}

function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
