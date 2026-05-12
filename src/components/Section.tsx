import { ReactNode } from "react";

type SectionProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function Section({ title, subtitle, children }: SectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-3xl font-semibold text-brand-primary">{title}</h2>
      {subtitle ? <p className="mt-2 text-stone-600">{subtitle}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}
