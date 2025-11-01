"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormAlert } from "@/components/ui/form-alert";
import { toast } from "sonner";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrors({});
    setGlobalError(null);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.error) {
          if (typeof data.error === "string") {
            setGlobalError(data.error);
          } else {
            setErrors(data.error);
          }
        } else {
          setGlobalError("Could not create your account. Try again.");
        }
        return;
      }

      toast.success("Account ready", { description: "We crafted your vault. Redirecting..." });
      router.replace("/cards");
      router.refresh();
    } catch (error) {
      console.error(error);
      setGlobalError("Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-16">
      <AuthCard title="Assemble your operator profile" description="Register to unlock biometric capture and hyper search.">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Field label="Name" error={errors.name?.[0]}>
            <Input
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              placeholder="Nova Starling"
              autoComplete="name"
            />
          </Field>
          <Field label="Email" error={errors.email?.[0]}>
            <Input
              type="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="nova@aurora.dev"
              autoComplete="email"
            />
          </Field>
          <Field
            label="Password"
            hint="Use 8+ characters with upper, lower, and digits"
            error={errors.password?.[0]}
          >
            <Input
              type="password"
              value={form.password}
              onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </Field>

          {globalError ? <FormAlert tone="error">{globalError}</FormAlert> : null}

          <div className="text-sm text-slate-300">
            Already synced?&nbsp;
            <Link href="/login" className="text-cyan-300 hover:text-white">
              Access the vault
            </Link>
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Calibrating..." : "Activate my vault"}
          </Button>
        </form>
      </AuthCard>
    </div>
  );
}
