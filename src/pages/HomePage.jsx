import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  MapPin,
  TrendingUp,
  KeyRound,
  ArrowRight,
  Users,
  FileCheck2,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  IMAGES,
  TRUST_BENEFITS,
  SERVICES,
  PROJECTS,
  PROPERTY_CATEGORIES,
  WHY_CHOOSE_US,
  SAMPLE_TESTIMONIALS,
} from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import AnimatedCounter from '../components/AnimatedCounter';
import CtaBanner from '../components/CtaBanner';

const BENEFIT_ICONS = {
  ShieldCheck,
  MapPin,
  TrendingUp,
  KeyRound,
};

const WHY_ICONS = {
  ShieldCheck,
  TrendingUp,
  Users,
  FileCheck2,
  HeartHandshake,
  KeyRound,
};

const PROPERTY_FILTERS = [
  'All Properties',
  'Residential',
  'Commercial',
  'Waterfront',
  'Investment',
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('All Properties');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const filteredProperties =
    activeFilter === 'All Properties'
      ? PROJECTS
      : PROJECTS.filter(
          (p) => p.category === activeFilter || p.filterTags.includes(activeFilter)
        );

  const activeTestimonial = SAMPLE_TESTIMONIALS[testimonialIdx];

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) =>
      prev === 0 ? SAMPLE_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) =>
      prev === SAMPLE_TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[580px] lg:min-h-[680px] flex items-center bg-[#302820] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={IMAGES.heroEstate}
            alt="Luxury residential estate in Ikoyi Lagos curated by Newage Home Property Investment"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#302820]/84 via-[#302820]/54 to-[#302820]/14"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C2A5] mb-4">
              Lagos, Nigeria · Real Estate &amp; Property Investment
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[62px] font-medium text-[#F8F5F0] leading-[1.08] tracking-tight mb-6">
              Acquire Prime Homes.
              <br />
              Build Lasting Wealth.
            </h1>
            <p className="text-base sm:text-lg text-[#F2EAE0]/92 leading-relaxed mb-9 max-w-lg">
              From verified residential estates and waterfront apartments to high-yield
              commercial developments, we connect discerning buyers and investors with premier
              Lagos real estate.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/properties"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#F8F5F0] text-[#302820] text-sm font-semibold hover:bg-[#D8C2A5] transition-colors whitespace-nowrap"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-[#F8F5F0]/70 bg-[#302820]/35 backdrop-blur-xs text-[#F8F5F0] text-sm font-medium hover:bg-[#F8F5F0]/15 transition-colors whitespace-nowrap"
              >
                <span>Our Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST / BENEFITS HORIZONTAL WHITE CARD */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 md:-mt-12">
        <Reveal y={14}>
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] shadow-[0_14px_40px_-14px_rgba(48,40,32,0.1)] p-6 sm:p-8 lg:px-10 lg:py-9">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {TRUST_BENEFITS.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.icon];
                return (
                  <div
                    key={benefit.id}
                    className="flex flex-col sm:flex-row items-start gap-3.5"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#F8F5F0] border border-[#E8DFD3] flex items-center justify-center shrink-0 text-[#302820]">
                      <Icon className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div>
                      <h2 className="font-serif-display text-lg sm:text-xl font-semibold text-[#302820] leading-snug">
                        {benefit.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#6B5B4D] leading-relaxed mt-1">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. REAL ESTATE SERVICES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A58F79] mb-3">
                WHAT WE DO
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#302820] leading-tight">
                Real Estate &amp; Investment Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#302820] hover:text-[#6B5B4D] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <Reveal key={service.slug} delay={Math.min(index * 0.04, 0.2)}>
              <Link
                to={`/services/${service.slug}`}
                className="group flex flex-col h-full bg-[#FFFFFF] rounded-xl border border-[#E8DFD3] overflow-hidden hover:shadow-[0_12px_32px_-12px_rgba(48,40,32,0.12)] transition-shadow duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F2EAE0]">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-xs text-[#A58F79] font-medium mb-1.5">
                    {service.category} · {service.timeline}
                  </p>
                  <h3 className="font-serif-display text-xl font-semibold text-[#302820] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#6B5B4D] leading-relaxed line-clamp-3 flex-1">
                    {service.shortDesc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#302820] group-hover:gap-2.5 transition-all">
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PROPERTIES / LISTINGS */}
      <section className="bg-[#FFFFFF] border-y border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A58F79] mb-3">
                  FEATURED LISTINGS
                </p>
                <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#302820] leading-tight">
                  Premier Properties &amp; Developments
                </h2>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8F5F0] border border-[#E8DFD3] rounded-xl"
                role="tablist"
                aria-label="Filter properties by category"
              >
                {PROPERTY_FILTERS.map((tab) => {
                  const active = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#302820] text-[#F8F5F0]'
                          : 'text-[#6B5B4D] hover:text-[#302820]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredProperties.map((property, idx) => (
              <Reveal key={property.slug} delay={Math.min(idx * 0.05, 0.2)}>
                <Link
                  to={`/properties/${property.slug}`}
                  className={`group block h-full rounded-xl overflow-hidden bg-[#F8F5F0] border border-[#E8DFD3] ${
                    idx === 0 && activeFilter === 'All Properties' ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`overflow-hidden bg-[#F2EAE0] ${
                      idx === 0 && activeFilter === 'All Properties'
                        ? 'aspect-[16/9]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ImageWithFallback
                      src={property.heroImage}
                      alt={`${property.title} in ${property.location}`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5B4D] mb-2">
                      <span>
                        {property.location} · {property.titleStatus}
                      </span>
                      <span className="font-semibold text-[#302820] tabular-nums">
                        {property.price}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif-display text-2xl font-semibold text-[#302820] group-hover:text-[#6B5B4D] transition-colors">
                        {property.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-[#A58F79] shrink-0 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-xs text-[#A58F79] font-medium mt-1 tabular-nums">
                      {property.area} · {property.deliveryStatus}
                    </p>
                    <p className="text-sm text-[#6B5B4D] leading-relaxed mt-2 line-clamp-2">
                      {property.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-[#302820] text-[#302820] text-sm font-semibold hover:bg-[#302820] hover:text-[#F8F5F0] transition-colors"
            >
              <span>Browse All Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. EXPLORE BY PROPERTY TYPE */}
      <section className="bg-[#F2EAE0] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6B5B4D] mb-3">
                  PROPERTY CATEGORIES
                </p>
                <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#302820]">
                  Find the Right Property For Your Goals
                </h2>
              </div>
              <p className="text-sm text-[#5A4D41] max-w-md">
                Explore curated asset classes across Lagos’s highest-performing residential and
                commercial corridors.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROPERTY_CATEGORIES.map((category, index) => (
              <Reveal key={category.id} delay={index * 0.04}>
                <Link
                  to={`/properties?type=${encodeURIComponent(category.title)}`}
                  className="group relative block aspect-[3/4] rounded-xl overflow-hidden bg-[#302820]"
                >
                  <ImageWithFallback
                    src={category.image}
                    alt={`${category.title} in Lagos`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#302820]/85 via-[#302820]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-serif-display text-xl font-semibold text-[#F8F5F0] leading-snug">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[#F2EAE0]/85 mt-1.5 leading-relaxed">
                      {category.subtitle}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT US SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A58F79] mb-3">
              ABOUT NEWAGE HOME PROPERTY INVESTMENT
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#302820] leading-[1.12] mb-6">
              Trusted Property Advisors. Strategic Real Estate Investments.
            </h2>
            <div className="space-y-4 text-base text-[#5A4D41] leading-relaxed mb-8">
              <p>
                Headquartered in Lagos, Nigeria, Newage Home Property Investment helps families,
                corporate organizations, and diaspora investors acquire verified homes,
                commercial buildings, and high-growth investment land with confidence.
              </p>
              <p>
                Every asset we represent undergoes strict title verification, structural
                inspection, and neighbourhood yield analysis—ensuring your real estate capital
                delivers both security today and strong appreciation tomorrow.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#D8C2A5]/60 mb-8">
              <div>
                <p className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#302820]">
                  <AnimatedCounter target={120} suffix="+" />
                </p>
                <p className="text-xs text-[#6B5B4D] mt-1">Properties Closed</p>
              </div>
              <div>
                <p className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#302820]">
                  <AnimatedCounter target={10} suffix="+" />
                </p>
                <p className="text-xs text-[#6B5B4D] mt-1">Years Market Expertise</p>
              </div>
              <div>
                <p className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#302820]">
                  <AnimatedCounter target={100} suffix="%" />
                </p>
                <p className="text-xs text-[#6B5B4D] mt-1">Title Due Diligence</p>
              </div>
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold hover:bg-[#463B30] transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="h-full min-h-[380px] lg:min-h-[520px] rounded-2xl overflow-hidden bg-[#F2EAE0] border border-[#E8DFD3]">
              <ImageWithFallback
                src={IMAGES.luxuryVilla}
                alt="Luxury detached pool villa in Lekki by Newage Home Property Investment"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="bg-[#FFFFFF] border-y border-[#E8DFD3] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A58F79] mb-3">
                THE NEWAGE STANDARD
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#302820]">
                Why Discerning Investors Choose Newage Home Property Investment
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="pt-6 border-t border-[#E8DFD3]">
                    <div className="w-10 h-10 rounded-lg bg-[#F8F5F0] flex items-center justify-center text-[#302820] mb-4">
                      <Icon className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <h3 className="font-serif-display text-2xl font-semibold text-[#302820] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6B5B4D] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS SLIDER */}
      <section className="bg-[#F8F5F0] py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A58F79] mb-3">
                CLIENT PERSPECTIVES
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#302820]">
                What Our Clients Say
              </h2>
              <p className="text-xs text-[#6B5B4D] mt-2">
                Illustrative sample client feedback representing typical Lagos real estate transactions.
              </p>
            </div>
          </Reveal>

          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] p-8 sm:p-12 shadow-[0_12px_36px_-14px_rgba(48,40,32,0.08)]">
            <div className="flex items-start justify-between gap-4 mb-6">
              <Quote className="w-8 h-8 text-[#D8C2A5] shrink-0" />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-lg border border-[#E8DFD3] flex items-center justify-center text-[#302820] hover:bg-[#F2EAE0] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-lg border border-[#E8DFD3] flex items-center justify-center text-[#302820] hover:bg-[#F2EAE0] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <blockquote className="font-serif-display text-2xl sm:text-3xl text-[#302820] leading-snug mb-8">
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </blockquote>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#F2EAE0]">
                  <div>
                    <p className="text-sm font-semibold text-[#302820]">
                      {activeTestimonial.author}
                    </p>
                    <p className="text-xs text-[#6B5B4D] mt-0.5">
                      {activeTestimonial.projectType}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {SAMPLE_TESTIMONIALS.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`View testimonial ${i + 1}`}
                        onClick={() => setTestimonialIdx(i)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          i === testimonialIdx
                            ? 'w-7 bg-[#302820]'
                            : 'w-2 bg-[#D8C2A5] hover:bg-[#A58F79]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 9. FULL-WIDTH CALL TO ACTION */}
      <CtaBanner />
    </PageTransition>
  );
}
