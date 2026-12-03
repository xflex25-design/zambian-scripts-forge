import { cn } from "@/lib/utils";

export function GoogleIcon({
  name,
  className,
  filled = false,
}: {
  name: string;
  className?: string;
  filled?: boolean;
}) {
  return (
    <span
      className={cn("material-symbols-rounded select-none shrink-0", className)}
      style={
        filled
          ? { fontVariationSettings: "'FILL' 1, 'wght' 500, 'GRAD' 0, 'opsz' 24" }
          : undefined
      }
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
