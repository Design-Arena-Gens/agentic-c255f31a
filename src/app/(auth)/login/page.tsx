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

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setGlobalError(null);

    try {
      const response = await fetch("/api/auth/login", {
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
          setGlobalError("Could not log in. Try again.");
        }
        return;
      }

      toast.success("Welcome back!", { description: "Redirecting to your vault." });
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
      <AuthCard title="Welcome back, Operator" description="Authenticate to unlock your Aurora Card Vault.">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Field label="Email" error={errors.email?.[0]}>
            <Input
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="you@cosmic.studio"
            />
          </Field>
          <Field label="Password" error={errors.password?.[0]}>
            <Input
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
              placeholder="••••••••"
            />
          </Field>

          {globalError ? <FormAlert tone="error">{globalError}</FormAlert> : null}

          <div className="flex items-center justify-between text-sm text-slate-300">
            <Link href="/register" className="hover:text-white">
              Need an account?
            </Link>
            <Link href="/reset" className="text-cyan-300 hover:text-white">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Authenticating..." : "Enter the Vault"}
          </Button>
        </form>
      </AuthCard>
    </div>
  );
}
