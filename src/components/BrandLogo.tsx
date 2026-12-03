import { useState } from "react";
import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export const LOGO_SRC = "/assets/aistudio/file_0000000097d0824692ac8da7f97dad90_78f59c27.png";

export function BrandLogo({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={cn(
          "inline-grid size-9 shrink-0 place-items-center rounded-[8px] bg-primary/10 text-primary",
          className,
        )}
        aria-hidden="true"
      >
        <Mail className="size-5" />
      </span>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt="Zalemba logo"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn("h-9 w-auto shrink-0 object-contain", className)}
    />
  );
}
