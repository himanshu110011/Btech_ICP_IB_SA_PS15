import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { INDUSTRIES } from '@/lib/constants';
import { projectPath } from '@/lib/routes';

export function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const industryLabel = INDUSTRIES.find((item) => item.value === project.industry)?.label || project.industry;

  return (
    <Link
      to={projectPath(project.slug)}
      className="group block h-full overflow-hidden rounded-md border border-smoke/10 bg-surface transition-all duration-base hover:-translate-y-1 hover:border-ember/40 hover:shadow-elevated focus-visible:outline-none focus-visible:shadow-focus"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-elevated">
        {!imageFailed && project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-slow group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-ember-radial text-sm text-stone-muted">
            Project image unavailable
          </div>
        )}
        {project.featured && (
          <Badge variant="gold" className="absolute left-4 top-4">Featured</Badge>
        )}
      </div>
      <div className="space-y-3 p-5">
        <Badge variant="outline">{industryLabel}</Badge>
        <h2 className="font-display text-xl font-semibold text-smoke">{project.title}</h2>
        <p className="line-clamp-2 text-sm leading-relaxed text-ash">{project.summary}</p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-flame">
          View case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default ProjectCard;
