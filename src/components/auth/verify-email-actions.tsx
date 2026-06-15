"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

/** Client actions for the verify-email screen — resend gives toast feedback (mock). */
export function VerifyEmailActions() {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  function resend() {
    if (sending) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast("Verification email sent again", "success");
    }, 700);
  }

  return (
    <div className="mt-2 flex w-full flex-col gap-3">
      <Button variant="accent" size="lg" type="button" onClick={resend} disabled={sending}>
        {sending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          "Resend verification email"
        )}
      </Button>
      <Button asChild variant="outline" size="lg">
        <Link href="/login">Back to sign in</Link>
      </Button>
    </div>
  );
}
