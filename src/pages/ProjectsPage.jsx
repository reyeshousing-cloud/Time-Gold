import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

const FILTERS = [
  'All Properties',
  'Residential',
  'Commercial',
  'Waterfront',
  'Investment',
];

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const typeParam = searchParams.get('type') || '';
  const [activeFilter, setActiveFilter] = useState('All Properties');

  useEffect(() => {
    if (typeParam) {
      setActiveFilter('All Properties');
    }
  }, [typeParam]);

  const filteredProperties = PROJECTS.filter((property) => {
    const matchesCategory =
      activeFilter === 'All Properties' ||
      property.category === activeFilter ||
      property.filterTags.includes(activeFilter);
    const matchesType =
      !typeParam || property.propertyType.toLowerCase() === typeParam.toLowerCase();
    return matchesCategory && matchesType;
  });

  const clearTypeFilter = () => {
    searchParams.delete('type');
    setSearchParams(searchParams);
  };

  return (
    <PageTransition>
      <section className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6B5B4D] mb-3">
              PROPERTY PORTFOLIO
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08] max-w-3xl mb-5">
              Verified Homes &amp; Investment Properties Across Lagos
            </h1>
            <p className="text-base sm:text-lg text-[#5A4D41] max-w-2xl leading-relaxed">
              Explore our curated portfolio of detached villas, gated terrace duplexes,
              waterfront residences, and income-generating commercial plazas.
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
            {typeParam && (
              <button
                type="button"
                onClick={clearTypeFilter}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F2EAE0] border border-[#D8C2A5] text-xs font-medium text-[#302820] hover:bg-[#D8C2A5]/40 transition-colors cursor-pointer"
              >
                <span>Type: {typeParam}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <span className="text-xs text-[#6B5B4D] tabular-nums">
              {filteredProperties.length} propert{filteredProperties.length === 1 ? 'y' : 'ies'}
            </span>
          </div>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] p-12 text-center">
            <h2 className="font-serif-display text-2xl font-semibold text-[#302820] mb-2">
              No matching properties in this filter
            </h2>
            <p className="text-sm text-[#6B5B4D] mb-6">
              Reset your active category or property type filter to view all Newage Home Property Investment listings.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All Properties');
                clearTypeFilter();
              }}
              className="px-6 py-2.5 rounded-lg bg-[#302820] text-[#F8F5F0] text-xs font-semibold cursor-pointer"
            >
              Show All Properties
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProperties.map((property, index) => (
              <Reveal key={property.slug} delay={Math.min(index * 0.05, 0.2)}>
                <Link
                  to={`/properties/${property.slug}`}
                  className="group flex flex-col h-full bg-[#FFFFFF] rounded-xl border border-[#E8DFD3] overflow-hidden hover:shadow-[0_14px_34px_-14px_rgba(48,40,32,0.12)] transition-shadow duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F2EAE0]">
                    <ImageWithFallback
                      src={property.heroImage}
                      alt={`${property.title} in ${property.location}`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A58F79] font-medium mb-2">
                      <span>{property.location}</span>
                      <span className="font-semibold text-[#302820] tabular-nums">
                        {property.price}
                      </span>
                    </div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#302820] mb-1 group-hover:text-[#6B5B4D] transition-colors">
                      {property.title}
                    </h2>
                    <p className="text-xs text-[#6B5B4D] mb-3 tabular-nums">
                      {property.area} · {property.titleStatus}
                    </p>
                    <p className="text-sm text-[#6B5B4D] leading-relaxed line-clamp-3 flex-1">
                      {property.summary}
                    </p>
                    <div className="mt-5 pt-4 border-t border-[#F2EAE0] flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#302820]">
                      <span>{property.deliveryStatus}</span>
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
