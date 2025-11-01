"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CardRecord } from "@/types/cards";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/ui/tag-input";
import { CameraCapture } from "@/components/cards/camera-capture";
import { ImageDropzone } from "@/components/cards/image-dropzone";
import { ImageGallery } from "@/components/cards/image-gallery";
import { CardReview, CardDraft } from "@/components/cards/card-review";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

interface CardDetailProps {
  card: CardRecord;
}

const themes = [
  { id: "aurora", label: "Aurora" },
  { id: "neon", label: "Neon" },
  { id: "solar", label: "Solar" },
  { id: "forest", label: "Forest" },
];

export function CardDetail({ card }: CardDetailProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: card.fullName,
    jobTitle: card.jobTitle ?? "",
    companyName: card.companyName ?? "",
    email: card.email ?? "",
    phone: card.phone ?? "",
    website: card.website ?? "",
    address: card.address ?? "",
    notes: card.notes ?? "",
    colorTheme: card.colorTheme ?? "aurora",
  });
  const [tags, setTags] = useState<string[]>(card.tags ?? []);
  const [images, setImages] = useState<{ dataUrl: string; mimeType: string }[]>(
    card.images.map((url) => ({ dataUrl: url, mimeType: parseMime(url) })),
  );
  const [showReview, setShowReview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleAddImages(list: { dataUrl: string; mimeType: string }[]) {
    setImages((prev) => [...prev, ...list].slice(0, 6));
  }

  function handleRemoveImage(index: number) {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  }

  function openReview() {
    if (!form.fullName.trim()) {
      toast.error("Full name is required");
      return;
    }
    if (images.length === 0) {
      toast.error("Include at least one card image");
      return;
    }
    setShowReview(true);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const payload = {
        ...form,
        tags,
        images,
      };
      const response = await fetch(`/api/cards/${card.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        const message = typeof data?.error === "string" ? data.error : "Unable to update card";
        toast.error(message);
        return;
      }

      const updated = data.card as CardRecord;
      setForm({
        fullName: updated.fullName,
        jobTitle: updated.jobTitle ?? "",
        companyName: updated.companyName ?? "",
        email: updated.email ?? "",
        phone: updated.phone ?? "",
        website: updated.website ?? "",
        address: updated.address ?? "",
        notes: updated.notes ?? "",
        colorTheme: updated.colorTheme ?? "aurora",
      });
      setTags(updated.tags ?? []);
      setImages(updated.images.map((url) => ({ dataUrl: url, mimeType: parseMime(url) })));
      setShowReview(false);
      toast.success("Card updated", { description: "Your vault reflects the new edits." });
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Unexpected error updating card");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Delete this card permanently?")) return;
    setDeleting(true);
    try {
      const response = await fetch(`/api/cards/${card.id}`, { method: "DELETE" });
      if (!response.ok) {
        toast.error("Failed to delete card");
        return;
      }
      toast.success("Card deleted");
      router.replace("/cards");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Unexpected error deleting card");
    } finally {
      setDeleting(false);
    }
  }

  const draft: CardDraft = {
    ...form,
    tags,
    images,
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Card detail</p>
          <h1 className="text-3xl font-semibold text-white">{card.fullName}</h1>
          <p className="text-sm text-slate-400">Last updated {formatDate(card.updatedAt)}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => router.push("/cards")}>Back to list</Button>
          <Button variant="secondary" onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </header>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Full name">
                <Input value={form.fullName} onChange={(event) => updateField("fullName", event.target.value)} />
              </Field>
              <Field label="Job title">
                <Input value={form.jobTitle} onChange={(event) => updateField("jobTitle", event.target.value)} />
              </Field>
              <Field label="Company">
                <Input value={form.companyName} onChange={(event) => updateField("companyName", event.target.value)} />
              </Field>
              <Field label="Email">
                <Input value={form.email} onChange={(event) => updateField("email", event.target.value)} />
              </Field>
              <Field label="Phone">
                <Input value={form.phone} onChange={(event) => updateField("phone", event.target.value)} />
              </Field>
              <Field label="Website">
                <Input value={form.website} onChange={(event) => updateField("website", event.target.value)} />
              </Field>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Field label="Address">
                <Textarea rows={3} value={form.address} onChange={(event) => updateField("address", event.target.value)} />
              </Field>
              <Field label="Notes">
                <Textarea rows={3} value={form.notes} onChange={(event) => updateField("notes", event.target.value)} />
              </Field>
            </div>
            <div className="mt-6 space-y-4">
              <Field label="Tags">
                <TagInput value={tags} onChange={setTags} />
              </Field>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Theme</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {themes.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => updateField("colorTheme", theme.id)}
                      className={`rounded-2xl border px-4 py-2 text-sm transition ${
                        form.colorTheme === theme.id
                          ? "border-cyan-400 bg-cyan-500/20 text-white"
                          : "border-slate-700/60 bg-slate-900/70 text-slate-300"
                      }`}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-semibold text-white">Attachments</h2>
            <p className="text-sm text-slate-300">Upload additional shots to keep this card pristine.</p>
            <div className="mt-4">
              <ImageDropzone onImages={handleAddImages} />
            </div>
            <div className="mt-6">
              <ImageGallery images={images} onRemove={handleRemoveImage} />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <CameraCapture onCapture={(image) => handleAddImages([image])} />
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Review & update</h3>
            <p className="text-sm text-slate-300">
              Preview changes before committing them to your vault ledger.
            </p>
            <Button className="w-full" onClick={openReview}>
              Preview update
            </Button>
          </div>
        </div>
      </section>

      <CardReview
        open={showReview}
        draft={draft}
        onClose={() => setShowReview(false)}
        onConfirm={handleSave}
        loading={saving}
      />
    </div>
  );
}

function parseMime(dataUrl: string) {
  const match = dataUrl.match(/^data:(.*?);base64/);
  return match ? match[1] : "image/jpeg";
}
