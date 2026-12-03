const ALIGN_CLASSES = {
  left: 'text-left items-start',
  center: 'text-center items-center mx-auto',
  right: 'text-right items-end ml-auto',
};

/**
 * Consistent section hierarchy with optional eyebrow, heading, and supporting description.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: HeadingTag = 'h2',
  className = '',
}) {
  const alignClass = ALIGN_CLASSES[align] || ALIGN_CLASSES.left;

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClass} ${className}`.trim()}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-ember sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <HeadingTag className="font-display text-2xl font-bold leading-tight text-smoke sm:text-3xl">
        {title}
      </HeadingTag>
      {description && (
        <p className="text-base leading-relaxed text-ash sm:text-lg">{description}</p>
      )}
    </div>
  );
}
