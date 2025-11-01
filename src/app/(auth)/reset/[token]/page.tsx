"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function PasswordResetConfirmPage() {
  const router = useRouter();
  const params = useParams<{ token: string }>();
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(params.token ?? "");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/auth/password/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.error) {
          const message = typeof data.error === "string" ? data.error : Object.values<string[]>(data.error)[0]?.[0];
          setError(message ?? "Invalid token or password");
        } else {
          setError("Unable to reset password. Try again.");
        }
        return;
      }

      toast.success("Password reset", {
        description: "Your vault password has been refreshed. Log in again.",
      });
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error(error);
      setError("Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-16">
      <AuthCard title="Finalize your reset" description="Enter the token and forge a brand new password.">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Field label="Reset token" hint="Paste the code from your request" error={undefined}>
            <Input value={token} onChange={(event) => setToken(event.target.value)} autoComplete="one-time-code" />
          </Field>
          <Field
            label="New password"
            hint="8+ characters, mixed case + digits"
            error={error ?? undefined}
          >
            <Input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </Field>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Resetting..." : "Re-arm password"}
          </Button>

          <div className="text-center text-xs text-slate-400">
            Lost your token?&nbsp;
            <Link href="/reset" className="text-cyan-300">
              Request another ↗
            </Link>
          </div>
        </form>
      </AuthCard>
    </div>
  );
}
