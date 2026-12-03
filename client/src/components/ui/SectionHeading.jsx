import { cn } from '@/lib/cn';
import { Badge } from './Badge';

/**
 * Consistent editorial heading block for marketing and portfolio sections.
 */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  titleAs: TitleTag = 'h2',
  actions,
  className,
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered ? 'items-center text-center mx-auto max-w-3xl' : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('space-y-3', isCentered ? 'flex flex-col items-center' : 'max-w-2xl')}>
        {eyebrow && (
          <Badge variant="ember" dot className="uppercase tracking-widest text-[11px]">
            {eyebrow}
          </Badge>
        )}

        <TitleTag className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-smoke">
          {title}
          {highlight && (
            <>
              {' '}
              <span className="text-gradient-ember">{highlight}</span>
            </>
          )}
        </TitleTag>

        {description && (
          <p className="text-base sm:text-lg text-ash leading-relaxed max-w-2xl">{description}</p>
        )}
      </div>

      {actions && !isCentered && <div className="shrink-0 pt-2 md:pt-0">{actions}</div>}
    </div>
  );
}

export default SectionHeading;
