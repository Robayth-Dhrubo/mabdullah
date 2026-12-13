import { ArrowUpRight } from "lucide-react";
import { SiteLink } from "./site-link";
import { useT } from "@/lib/i18n";
export function EmptySection({
  title,
  body,
  href = "/contact",
  label = "Contact the office",
}: {
  title: string;
  body: string;
  href?: string;
  label?: string;
}) {
  const t = useT();
  return (
    <div className="rounded-2xl border bg-secondary/50 p-7 md:p-10">
      <h2 className="font-display text-2xl font-semibold text-ink">
        {t(title)}
      </h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        {t(body)}
      </p>
      <SiteLink
        to={href}
        className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
      >
        {t(label)}
        <ArrowUpRight className="h-4 w-4" />
      </SiteLink>
    </div>
  );
}
