import { useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Button, Container, PageHero, SkeletonCard } from '@/components/ui';
import { CTASection } from '@/components/ui/CTASection';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { INDUSTRIES } from '@/lib/constants';
import { useApiResource } from '@/hooks/useApiResource';
import { PageTransition } from '@/components/motion';

const PAGE_SIZE = 9;

export function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedIndustry = searchParams.get('industry') || 'ALL';
  const selectedIndustry = INDUSTRIES.some((item) => item.value === requestedIndustry)
    ? requestedIndustry
    : 'ALL';
  const requestedPage = Number(searchParams.get('page') || 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const requestPath = useMemo(() => {
    const query = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (selectedIndustry !== 'ALL') query.set('industry', selectedIndustry);
    return `/projects?${query.toString()}`;
  }, [page, selectedIndustry]);
  const { data, error, isLoading, retry } = useApiResource(requestPath);
  const projects = data?.projects || [];
  const pagination = data?.pagination;

  const selectIndustry = (industry) => {
    const next = new URLSearchParams(searchParams);
    if (industry === 'ALL') next.delete('industry');
    else next.set('industry', industry);
    next.delete('page');
    setSearchParams(next);
  };

  const goToPage = (nextPage) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow="Portfolio"
        title="Selected work,"
        highlight="made with purpose."
        description="Explore concept work and published projects across different industries and digital challenges."
      />

      <section className="py-12 sm:py-16">
        <Container className="space-y-9">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-stone-light">Browse by industry</h2>
            <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter projects by industry">
              {INDUSTRIES.map((industry) => (
                <button
                  key={industry.value}
                  type="button"
                  aria-pressed={selectedIndustry === industry.value}
                  onClick={() => selectIndustry(industry.value)}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:shadow-focus ${
                    selectedIndustry === industry.value
                      ? 'border-ember bg-ember/15 text-flame'
                      : 'border-smoke/15 bg-surface text-stone-light hover:border-ember/45 hover:text-smoke'
                  }`}
                >
                  {industry.label}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: PAGE_SIZE }, (_, index) => <SkeletonCard key={index} />)}
            </div>
          ) : error ? (
            <div className="rounded-md border border-status-danger/30 bg-status-danger/5 p-8 text-center">
              <p className="text-stone-light">We could not load projects right now.</p>
              <p className="mt-2 text-sm text-ash">{error.message}</p>
              <Button className="mt-5" variant="outline" onClick={retry}>Try again</Button>
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-md border border-smoke/10 bg-surface p-8 text-center">
              <h2 className="font-display text-xl font-semibold text-smoke">No projects in this category yet.</h2>
              <p className="mt-2 text-sm text-ash">Choose another industry or check back soon.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <ProjectCard key={project._id || project.slug} project={project} />
                ))}
              </div>
              {pagination?.totalPages > 1 && (
                <nav aria-label="Project pages" className="flex items-center justify-between border-t border-smoke/10 pt-6">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => goToPage(page - 1)}
                    leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-ash">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= pagination.totalPages}
                    onClick={() => goToPage(page + 1)}
                    rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Next
                  </Button>
                </nav>
              )}
            </>
          )}
        </Container>
      </section>

      <CTASection />
    </PageTransition>
  );
}

export default WorkPage;
