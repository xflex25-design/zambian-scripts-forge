import { GoogleIcon } from "@/components/GoogleIcon";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, string> = {
  "job-application": "work",
  cv: "description",
  helsb: "school",
  "school-letter": "menu_book",
  business: "bar_chart",
  "other-letter": "mail",
  "student-visa-sop": "flight_takeoff",
  "ats-resume": "fact_check",
};

export function DocIcon({
  id,
  className,
  iconClassName,
}: {
  id: string;
  emoji?: string;
  className?: string;
  iconClassName?: string;
}) {
  const iconName = ICON_MAP[id] ?? "article";

  return (
    <span
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-[10px] bg-secondary text-primary",
        className,
      )}
      aria-hidden="true"
    >
      <GoogleIcon name={iconName} filled className={cn("text-[22px]", iconClassName)} />
    </span>
  );
}
