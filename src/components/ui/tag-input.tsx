"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface TagInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
}

export function TagInput({ value, onChange, placeholder }: TagInputProps) {
  const [input, setInput] = useState("");

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      const trimmed = input.trim();
      if (trimmed && !value.includes(trimmed)) {
        onChange([...value, trimmed]);
      }
      setInput("");
    } else if (event.key === "Backspace" && !input) {
      onChange(value.slice(0, -1));
    }
  }

  function removeTag(tag: string) {
    onChange(value.filter((item) => item !== tag));
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-700/60 bg-slate-950/60 px-3 py-2">
      {value.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => removeTag(tag)}
          className="group inline-flex items-center gap-1 rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200"
        >
          #{tag}
          <span className="text-slate-400 group-hover:text-white">×</span>
        </button>
      ))}
      <input
        value={input}
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={cn("flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500", {
          "min-w-[8rem]": value.length === 0,
        })}
      />
    </div>
  );
}
