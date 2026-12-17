import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { StatePanel } from "@/components/elements/StatePanel";
import { buttonVariants } from "@/components/ui/button";

interface RequireAccessProps {
  reason?: string;
}

export function RequireAccess({
  reason = "Your account doesn’t have access to this page. Please contact your tutor to request access.",
}: RequireAccessProps) {
  return (
    <StatePanel
      icon={<LockKeyhole className="size-5" />}
      label="Access restricted"
      title="Access is required to continue."
      description={reason}
    >
    <button
      type="button"
      className={buttonVariants({variant: "outline", size: "default"})}
    >
      <Link href="/" className="rounded text-sm text-muted-foreground underline-offset-4 hover:text-foreground">
        Back to home
      </Link>
    </button>
    </StatePanel>
  );
}
