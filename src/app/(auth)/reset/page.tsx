"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormAlert } from "@/components/ui/form-alert";
import { toast } from "sonner";

export default function PasswordResetRequestPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setToken(null);
    setLoading(true);

    try {
      const response = await fetch("/api/auth/password/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.error) {
          const message = Object.values<string[]>(data.error)?.[0]?.[0];
          setError(message ?? "Something went wrong");
        } else {
          setError("Something went wrong. Try again.");
        }
        return;
      }

      toast.success("Reset link generated", {
        description: "Use the token below to finalize your reset.",
      });
      if (data?.token) {
        setToken(data.token);
      }
    } catch (error) {
      console.error(error);
      setError("Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-16">
      <AuthCard
        title="Reset your access key"
        description="Enter your vault email and we'll forge a fresh access token."
      >
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Field label="Email" error={error ?? undefined}>
            <Input
              type="email"
              value={email}
              placeholder="pilot@aurora.dev"
              onChange={(event) => setEmail(event.target.value)}
            />
          </Field>

          {token ? (
            <FormAlert tone="success" className="space-y-2 text-left">
              <div className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-200">Reset token</div>
              <div className="break-all font-mono text-lg">{token}</div>
              <p className="text-xs text-emerald-100/80">
                Paste this token on the confirmation screen to set a new password.
              </p>
              <Link href={`/reset/${token}`} className="block text-xs text-cyan-200 underline">
                Continue to confirmation ↗
              </Link>
            </FormAlert>
          ) : null}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Generating token..." : "Send reset token"}
          </Button>
        </form>
      </AuthCard>
    </div>
  );
}
