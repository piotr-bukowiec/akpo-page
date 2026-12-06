import { cn } from "@/lib/utils";

export type FlagCode = "pl" | "fr" | "gb" | "de";

/** 4:3 flag from flag-icons (copied to public/flags). Decorative – pair it with a text label. */
export function Flag({ code, className }: { code: FlagCode; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimisation needed
    <img
      src={`/flags/${code}.svg`}
      alt=""
      aria-hidden
      width={20}
      height={15}
      className={cn("h-[15px] w-5 shrink-0 rounded-[2px] object-cover shadow-[0_0_0_1px_rgb(0_0_0/0.12)]", className)}
    />
  );
}
