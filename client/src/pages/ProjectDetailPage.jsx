import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Badge, Button, Card, Container, PageHero, Skeleton } from '@/components/ui';
import { CTASection } from '@/components/ui/CTASection';
import { PageTransition } from '@/components/motion';
import { useApiResource } from '@/hooks/useApiResource';
import { INDUSTRIES } from '@/lib/constants';

function getSafeLiveUrl(value) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function LoadingCaseStudy() {
  return (
    <Container className="space-y-10 py-16 sm:py-24">
      <div className="max-w-3xl space-y-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-14 w-full max-w-2xl" />
        <Skeleton className="h-6 w-full max-w-xl" />
      </div>
      <Skeleton className="aspect-[16/8] w-full rounded-md" />
      <div className="grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((item) => <Skeleton key={item} className="h-40 rounded-md" />)}
      </div>
    </Container>
  );
}

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const { data, error, isLoading, retry } = useApiResource(`/projects/${encodeURIComponent(slug)}`);

  if (isLoading) {
    return <PageTransition><LoadingCaseStudy /></PageTransition>;
  }

  if (error) {
    const notFound = error.status === 404;
    return (
      <PageTransition>
        <Container className="py-20 text-center sm:py-28">
          <Badge variant={notFound ? 'outline' : 'danger'}>{notFound ? 'Project not found' : 'Unable to load project'}</Badge>
          <h1 className="mt-5 font-display text-3xl font-bold text-smoke sm:text-4xl">
            {notFound ? 'This case study is not available.' : 'Something interrupted the request.'}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ash">{error.message}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {!notFound && <Button variant="outline" onClick={retry}>Try again</Button>}
            <Button to="/work" leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}>
              Back to all work
            </Button>
          </div>
        </Container>
      </PageTransition>
    );
  }

  const project = data?.project;
  if (!project) {
    return (
      <PageTransition>
        <Container className="py-20 text-center sm:py-28">
          <h1 className="font-display text-3xl font-bold text-smoke">Project details are unavailable.</h1>
          <Button className="mt-6" to="/work">Back to all work</Button>
        </Container>
      </PageTransition>
    );
  }

  const industry = INDUSTRIES.find((item) => item.value === project.industry)?.label || project.industry;
  const liveUrl = getSafeLiveUrl(project.liveUrl);
  const gallery = (project.gallery || []).filter((image) => image && image !== project.coverImage);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Case study"
        title={project.title}
        description={project.summary}
      >
        <Badge variant="outline">{industry}</Badge>
        {project.year && <Badge variant="outline">{project.year}</Badge>}
        {project.clientName && <Badge variant="outline">{project.clientName}</Badge>}
        {liveUrl && (
          <Button
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          >
            Visit live project
          </Button>
        )}
      </PageHero>

      <section className="py-10 sm:py-16">
        <Container className="space-y-12">
          <div className="overflow-hidden rounded-md border border-smoke/10 bg-surface-elevated">
            <img
              src={project.coverImage}
              alt={`${project.title} cover`}
              className="max-h-[70vh] w-full object-cover"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              { title: 'The challenge', text: project.problem },
              { title: 'The approach', text: project.solution },
              { title: 'The outcome', text: project.result },
            ].map((item) => (
              <Card key={item.title} className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-smoke">{item.title}</h2>
                <p className="text-sm leading-relaxed text-ash">{item.text}</p>
              </Card>
            ))}
          </div>

          {gallery.length > 0 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-bold text-smoke">More from the project</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {gallery.map((image, index) => (
                  <div key={`${image}-${index}`} className="overflow-hidden rounded-md border border-smoke/10 bg-surface-elevated">
                    <img
                      src={image}
                      alt={`${project.title} gallery image ${index + 1}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.techStack?.length > 0 && (
            <div className="space-y-4 border-t border-smoke/10 pt-8">
              <h2 className="font-display text-xl font-semibold text-smoke">Technology & tools</h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((technology) => (
                  <Badge key={technology} variant="outline">{technology}</Badge>
                ))}
              </div>
            </div>
          )}

          <Link to="/work" className="inline-flex items-center gap-2 text-sm font-medium text-flame hover:text-smoke">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all work
          </Link>
        </Container>
      </section>

      <CTASection
        eyebrow="Your idea, next"
        title="Ready to make something"
        highlight="of your own?"
      />
    </PageTransition>
  );
}

export default ProjectDetailPage;
