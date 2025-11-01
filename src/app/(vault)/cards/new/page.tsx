"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CameraCapture } from "@/components/cards/camera-capture";
import { ImageDropzone } from "@/components/cards/image-dropzone";
import { ImageGallery } from "@/components/cards/image-gallery";
import { CardReview, CardDraft } from "@/components/cards/card-review";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/ui/tag-input";
import { toast } from "sonner";

const themes = [
  { id: "aurora", label: "Aurora" },
  { id: "neon", label: "Neon" },
  { id: "solar", label: "Solar" },
  { id: "forest", label: "Forest" },
];

export default function NewCardPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    jobTitle: "",
    companyName: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    notes: "",
    colorTheme: "aurora",
  });
  const [tags, setTags] = useState<string[]>([]);
  const [images, setImages] = useState<{ dataUrl: string; mimeType: string }[]>([]);
  const [showReview, setShowReview] = useState(false);
  const [saving, setSaving] = useState(false);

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
      toast.error("Capture or upload at least one image");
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
      const response = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        const message = typeof data?.error === "string" ? data.error : "Could not save card";
        toast.error(message);
        return;
      }

      toast.success("Card saved", { description: "Redirecting to card detail." });
      setShowReview(false);
      router.replace(`/cards/${data.card.id}`);
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Unexpected error saving card");
    } finally {
      setSaving(false);
    }
  }

  const draft: CardDraft = {
    ...form,
    tags,
    images,
  };

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Card registration</p>
        <h1 className="text-3xl font-semibold text-white">Capture a new identity</h1>
        <p className="text-sm text-slate-300">
          Use live camera or upload multiple angles, then review and deploy the card into your vault.
        </p>
      </header>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Full name">
                <Input
                  value={form.fullName}
                  onChange={(event) => updateField("fullName", event.target.value)}
                  placeholder="Nova Starling"
                />
              </Field>
              <Field label="Job title">
                <Input
                  value={form.jobTitle}
                  onChange={(event) => updateField("jobTitle", event.target.value)}
                  placeholder="Brand Architect"
                />
              </Field>
              <Field label="Company">
                <Input
                  value={form.companyName}
                  onChange={(event) => updateField("companyName", event.target.value)}
                  placeholder="Aurora Collective"
                />
              </Field>
              <Field label="Email">
                <Input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="nova@aurora.dev"
                />
              </Field>
              <Field label="Phone">
                <Input
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="+1 (555) 234-5678"
                />
              </Field>
              <Field label="Website">
                <Input
                  value={form.website}
                  onChange={(event) => updateField("website", event.target.value)}
                  placeholder="https://aurora.dev"
                />
              </Field>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Field label="Address">
                <Textarea
                  rows={3}
                  value={form.address}
                  onChange={(event) => updateField("address", event.target.value)}
                  placeholder="123 Comet Ave, Neon City"
                />
              </Field>
              <Field label="Notes" hint="Add context, topics, or meeting details">
                <Textarea
                  rows={3}
                  value={form.notes}
                  onChange={(event) => updateField("notes", event.target.value)}
                  placeholder="Met at Aurora Summit. Interested in AR collaboration."
                />
              </Field>
            </div>
            <div className="mt-6 space-y-4">
              <Field label="Tags" hint="Press enter after each tag">
                <TagInput value={tags} onChange={setTags} placeholder="design, summit, vip" />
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
            <h2 className="text-lg font-semibold text-white">Upload imagery</h2>
            <p className="text-sm text-slate-300">
              Combine live capture with uploads for the richest detail coverage. We recommend at least two angles.
            </p>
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

          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-lg font-semibold text-white">Review & deploy</h3>
            <p className="text-sm text-slate-300">
              Preview the holographic card before it enters your vault. Edit fields above then confirm.
            </p>
            <div className="mt-6 space-y-3">
              <Button className="w-full" onClick={openReview}>
                Preview and save
              </Button>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => router.push("/cards")}
              >
                Cancel
              </Button>
            </div>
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

      {saving ? <div className="fixed inset-0 z-40 bg-slate-950/50" /> : null}
    </div>
  );
}
