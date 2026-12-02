import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

const CATEGORIES = [
  'All Services',
  'Brokerage',
  'Investment',
  'Development',
  'Commercial',
  'Leasing',
  'Advisory',
  'Management',
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Services');

  const visibleServices =
    selectedCategory === 'All Services'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6B5B4D] mb-3">
              REAL ESTATE &amp; ADVISORY
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08] max-w-3xl mb-5">
              Property Investment &amp; Real Estate Services Built on Trust
            </h1>
            <p className="text-base sm:text-lg text-[#5A4D41] max-w-2xl leading-relaxed">
              From verified home acquisitions and title searches to residential estate
              development, commercial leasing, and asset management across Lagos, Nigeria.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter & Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFFFFF] border border-[#E8DFD3] rounded-xl">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#302820] text-[#F8F5F0]'
                    : 'text-[#6B5B4D] hover:text-[#302820]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#6B5B4D] tabular-nums">
            Showing {visibleServices.length} specialized service
            {visibleServices.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleServices.map((service, index) => (
            <Reveal key={service.slug} delay={Math.min(index * 0.05, 0.2)}>
              <div className="group bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] overflow-hidden flex flex-col h-full hover:shadow-[0_14px_36px_-14px_rgba(48,40,32,0.12)] transition-shadow duration-300">
                <Link
                  to={`/services/${service.slug}`}
                  className="aspect-[16/10] overflow-hidden bg-[#F2EAE0] block"
                >
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </Link>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#A58F79] font-medium mb-2">
                    <span>{service.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Timeline: {service.timeline}</span>
                  </div>
                  <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#302820] mb-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#6B5B4D] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-[#5A4D41] leading-relaxed mb-5">
                    {service.overview}
                  </p>
                  <ul className="space-y-2 mb-7 flex-1">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#6B5B4D]">
                        <CheckCircle2 className="w-4 h-4 text-[#A58F79] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-5 border-t border-[#F2EAE0] flex items-center justify-between">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#302820] hover:text-[#6B5B4D] transition-colors"
                    >
                      <span>Explore Service Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="text-xs font-medium text-[#6B5B4D] hover:text-[#302820] underline underline-offset-4"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
