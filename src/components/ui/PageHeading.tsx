export function PageHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-14 border-b border-line pb-10">
      <h1 className="break-words font-display text-[clamp(2.75rem,7vw,5rem)] leading-none tracking-tight">{title}</h1>
      {intro && <p className="mt-5 max-w-[56ch] text-lg text-muted">{intro}</p>}
    </div>
  );
}
