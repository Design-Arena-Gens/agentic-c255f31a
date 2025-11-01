"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("You are logged out", { description: "See you soon." });
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Could not log out");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button variant="ghost" size="sm" onClick={handleLogout} disabled={loading} className="text-slate-300">
      {loading ? "Leaving..." : "Logout"}
    </Button>
  );
}
