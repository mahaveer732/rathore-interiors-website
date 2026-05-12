type PlaceholderImageProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function PlaceholderImage({ title, subtitle, className = "" }: PlaceholderImageProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-stone-200 bg-gradient-to-br from-stone-100 via-stone-50 to-amber-50 ${className}`}
    >
      <div className="absolute inset-0 opacity-50 [background:radial-gradient(circle_at_top_right,_#f59e0b_0,_transparent_40%),radial-gradient(circle_at_bottom_left,_#1f2937_0,_transparent_45%)]" />
      <div className="relative flex h-full min-h-48 items-end p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brand-accent">Demo Visual</p>
          <p className="mt-1 text-lg font-semibold text-brand-primary">{title}</p>
          {subtitle ? <p className="text-sm text-stone-700">{subtitle}</p> : null}
        </div>
      </div>
    </div>
  );
}
