import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

const FILTERS = [
  'All Projects',
  'Residential',
  'Commercial',
  'Interior Design',
  'Building Projects',
];

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const styleParam = searchParams.get('style') || '';
  const [activeFilter, setActiveFilter] = useState('All Projects');

  useEffect(() => {
    if (styleParam) {
      setActiveFilter('All Projects');
    }
  }, [styleParam]);

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      activeFilter === 'All Projects' ||
      project.category === activeFilter ||
      project.filterTags.includes(activeFilter);
    const matchesStyle =
      !styleParam || project.style.toLowerCase() === styleParam.toLowerCase();
    return matchesCategory && matchesStyle;
  });

  const clearStyleFilter = () => {
    searchParams.delete('style');
    setSearchParams(searchParams);
  };

  return (
    <PageTransition>
      <section className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6B5B4D] mb-3">
              PORTFOLIO ARCHIVE
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08] max-w-3xl mb-5">
              Spaces We&apos;ve Transformed Across Lagos
            </h1>
            <p className="text-base sm:text-lg text-[#5A4D41] max-w-2xl leading-relaxed">
              Explore our residential sanctuaries, bespoke kitchens, commercial executive
              suites, and ground-up building commissions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFFFFF] border border-[#E8DFD3] rounded-xl">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#302820] text-[#F8F5F0]'
                    : 'text-[#6B5B4D] hover:text-[#302820]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {styleParam && (
              <button
                type="button"
                onClick={clearStyleFilter}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F2EAE0] border border-[#D8C2A5] text-xs font-medium text-[#302820] hover:bg-[#D8C2A5]/40 transition-colors cursor-pointer"
              >
                <span>Style: {styleParam}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <span className="text-xs text-[#6B5B4D] tabular-nums">
              {filteredProjects.length} project{filteredProjects.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] p-12 text-center">
            <h2 className="font-serif-display text-2xl font-semibold text-[#302820] mb-2">
              No matching projects in this combination
            </h2>
            <p className="text-sm text-[#6B5B4D] mb-6">
              Reset your active category or style filter to view all TIMEGOLD projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All Projects');
                clearStyleFilter();
              }}
              className="px-6 py-2.5 rounded-lg bg-[#302820] text-[#F8F5F0] text-xs font-semibold cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={Math.min(index * 0.05, 0.2)}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group flex flex-col h-full bg-[#FFFFFF] rounded-xl border border-[#E8DFD3] overflow-hidden hover:shadow-[0_14px_34px_-14px_rgba(48,40,32,0.12)] transition-shadow duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F2EAE0]">
                    <ImageWithFallback
                      src={project.heroImage}
                      alt={`${project.title} in ${project.location}`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#A58F79] font-medium mb-2">
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.style}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#302820] mb-2 group-hover:text-[#6B5B4D] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#6B5B4D] leading-relaxed line-clamp-3 flex-1">
                      {project.summary}
                    </p>
                    <div className="mt-5 pt-4 border-t border-[#F2EAE0] flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#302820]">
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
