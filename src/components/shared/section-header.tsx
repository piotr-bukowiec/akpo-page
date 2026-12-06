import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({ id, eyebrow, title, description, align = "left", className }: SectionHeaderProps) {
  return (
    <header className={cn("mb-10 max-w-3xl sm:mb-12", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "mb-3 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-gold uppercase",
          align === "center" && "justify-center",
        )}
      >
        <span aria-hidden className="h-px w-8 bg-gold-soft" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-bold sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-pretty text-muted-foreground">{description}</p>}
    </header>
  );
}
