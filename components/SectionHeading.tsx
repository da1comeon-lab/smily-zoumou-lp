type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
};

export function SectionHeading({ eyebrow, title, lead }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-11 max-w-3xl text-center">
      <p className="mb-4 flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-sage">
        <span className="h-px w-8 bg-sage/50" aria-hidden="true" />
        {eyebrow}
        <span className="h-px w-8 bg-sage/50" aria-hidden="true" />
      </p>
      <h2 className="text-[26px] font-semibold leading-snug text-walnut md:text-4xl md:leading-snug">{title}</h2>
      {lead ? <p className="mt-5 text-sm leading-8 text-cocoa md:text-base">{lead}</p> : null}
    </div>
  );
}
