import { Card,Section } from "@/components/ui";
import { Privacy } from "@/types";

type PrivacySectionProps = {
  privacysec: Privacy[];
};

export function PrivacySection({ privacysec }: PrivacySectionProps) {
  return (
    <Section background="muted">
    <div className="space-y-8">
      {privacysec.map((p) => (
        <Card
          key={p.title}
          className="rounded-xl border border-border p-10 shadow-sm "
        >
          <div className="flex items-start gap-5">
            {/* Orange line */}
            <span className="mt-2 h-10 w-1 rounded-full bg-accent" />

            {/* Content */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground">
                {p.title}
              </h2>

              <p className="mt-3 text-base leading-8 text-muted-foreground">
                {p.description}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
    </Section>
  );
}