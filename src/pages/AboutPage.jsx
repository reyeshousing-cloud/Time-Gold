import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Users,
  Ruler,
  HeartHandshake,
  CalendarCheck,
} from 'lucide-react';
import { IMAGES, WHY_CHOOSE_US } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import AnimatedCounter from '../components/AnimatedCounter';
import CtaBanner from '../components/CtaBanner';

const WHY_ICONS = {
  ShieldCheck,
  Sparkles,
  Users,
  Ruler,
  HeartHandshake,
  CalendarCheck,
};

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6B5B4D] mb-3">
              OUR STORY · LAGOS, NIGERIA
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08] max-w-4xl mb-6">
              Creating Beautiful Spaces. Building Lasting Impressions.
            </h1>
            <p className="text-base sm:text-lg text-[#5A4D41] max-w-2xl leading-relaxed">
              TIMEGOLD BUILDING &amp; INTERIOR DECORATION is a multidisciplinary Lagos
              practice dedicated to architectural construction, refined interior decoration,
              and enduring craftsmanship.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="h-full min-h-[380px] rounded-2xl overflow-hidden bg-[#F2EAE0] border border-[#E8DFD3]">
              <ImageWithFallback
                src={IMAGES.heroLiving}
                alt="TIMEGOLD luxury living room craft in Lagos"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#302820] leading-tight">
              Where Structural Integrity Meets Quiet Luxury
            </h2>
            <p className="text-base text-[#5A4D41] leading-relaxed">
              Too often, property owners must manage separate contractors for structural
              building works and interior decoration—leading to mismatched finishes, late
              lighting compromises, and avoidable delays. TIMEGOLD was founded to unify both
              disciplines under one accountable studio.
            </p>
            <p className="text-base text-[#5A4D41] leading-relaxed">
              From reinforced foundations and weather-resilient facades in Lekki to custom
              walnut joinery, POP cove ceilings, and bespoke soft furnishings in Ikoyi and
              Victoria Island, our engineers, artisans, and interior designers collaborate
              from blueprint to final cushion placement.
            </p>
            <p className="text-base text-[#5A4D41] leading-relaxed">
              Every project is guided by three commitments: honest material quality,
              disciplined site supervision, and spaces tailored around how you truly live
              and work.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#D8C2A5]/60">
              <div>
                <p className="font-serif-display text-3xl font-semibold text-[#302820]">
                  <AnimatedCounter target={85} suffix="+" />
                </p>
                <p className="text-xs text-[#6B5B4D] mt-1">Projects Delivered</p>
              </div>
              <div>
                <p className="font-serif-display text-3xl font-semibold text-[#302820]">
                  <AnimatedCounter target={10} suffix="+" />
                </p>
                <p className="text-xs text-[#6B5B4D] mt-1">Years Experience</p>
              </div>
              <div>
                <p className="font-serif-display text-3xl font-semibold text-[#302820]">
                  <AnimatedCounter target={8} />
                </p>
                <p className="text-xs text-[#6B5B4D] mt-1">Core Disciplines</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy & Values */}
      <section className="bg-[#FFFFFF] border-y border-[#E8DFD3] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A58F79] mb-3">
                OUR PRINCIPLES
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#302820]">
                The Pillars Behind Every Commission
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

          <div className="mt-14 pt-10 border-t border-[#E8DFD3] flex flex-wrap items-center justify-between gap-6">
            <p className="font-serif-display text-2xl text-[#302820]">
              Explore how we translate these standards into finished homes and offices.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold hover:bg-[#463B30] transition-colors"
              >
                <span>View Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#302820] text-[#302820] text-sm font-semibold hover:bg-[#F8F5F0] transition-colors"
              >
                <span>Our Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
