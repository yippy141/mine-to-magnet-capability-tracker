export function SectionHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-medium tracking-tight text-zinc-900 sm:text-4xl">
        {title}
      </h2>
      {lede && (
        <p className="mt-5 text-base leading-7 text-zinc-600 sm:text-lg">
          {lede}
        </p>
      )}
    </div>
  );
}
