import type { LucideIcon } from "lucide-react";

type ProcessStepProps = { number: number; icon: LucideIcon; title: string; description: string };

export function ProcessStep({ number, icon: Icon, title, description }: ProcessStepProps) {
  return (
    <li>
      <div className="flex items-center gap-4">
        <span className="flex size-14 items-center justify-center rounded-full border bg-card text-primary shadow-sm">
          <Icon aria-hidden className="size-6" />
        </span>
        <span aria-hidden className="font-heading text-3xl font-light text-gold">
          {String(number).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm text-pretty text-muted-foreground">{description}</p>
    </li>
  );
}
