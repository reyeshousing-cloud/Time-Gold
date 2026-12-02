import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Maximize2,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { PROJECTS, getWhatsAppUrl } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const property = PROJECTS.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState(property ? property.heroImage : '');

  useEffect(() => {
    if (property) {
      setActiveImage(property.heroImage);
    }
  }, [property]);

  if (!property) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="font-serif-display text-4xl text-[#302820] mb-4">
            Property Not Found
          </h1>
          <p className="text-[#6B5B4D] mb-8">
            We could not find that property in our current portfolio.
          </p>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Properties</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === property.slug);
  const nextProperty = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <PageTransition>
      <section className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B5B4D] hover:text-[#302820] mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Properties</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A58F79] mb-2">
                {property.category} · {property.propertyType}
              </p>
              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08]">
                {property.title}
              </h1>
            </div>
            <div className="flex flex-col sm:items-end gap-2">
              <p className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#302820] tabular-nums">
                {property.price}
              </p>
              <div className="flex flex-wrap items-center gap-5 text-sm text-[#5A4D41] tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#A58F79]" />
                  {property.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4 text-[#A58F79]" />
                  {property.area}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#A58F79]" />
                  {property.titleStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#E8DFD3] aspect-[16/9] mb-4">
          <ImageWithFallback
            src={activeImage || property.heroImage}
            alt={property.title}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>

        {property.gallery.length > 1 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-14">
            {property.gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImage === imgUrl
                    ? 'border-[#302820] opacity-100'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <ImageWithFallback
                  src={imgUrl}
                  alt={`${property.title} view ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Property Overview & Investment Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-serif-display text-3xl font-medium text-[#302820] mb-3">
                Property Overview
              </h2>
              <p className="text-base text-[#5A4D41] leading-relaxed">{property.summary}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E8DFD3]">
              <div>
                <h3 className="font-serif-display text-2xl font-semibold text-[#302820] mb-2">
                  Market Context
                </h3>
                <p className="text-sm text-[#6B5B4D] leading-relaxed">
                  {property.challenge}
                </p>
              </div>
              <div>
                <h3 className="font-serif-display text-2xl font-semibold text-[#302820] mb-2">
                  Investment Advantage
                </h3>
                <p className="text-sm text-[#6B5B4D] leading-relaxed">
                  {property.solution}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E8DFD3]">
              <h3 className="font-serif-display text-2xl font-semibold text-[#302820] mb-4">
                Key Features &amp; Documentation
              </h3>
              <ul className="space-y-3">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#5A4D41]">
                    <CheckCircle2 className="w-5 h-5 text-[#A58F79] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] p-8 space-y-6">
              <h3 className="font-serif-display text-2xl font-semibold text-[#302820]">
                Property Specifications
              </h3>
              <dl className="divide-y divide-[#F2EAE0] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B5B4D]">Asking Price</dt>
                  <dd className="font-semibold text-[#302820] text-right tabular-nums">{property.price}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B5B4D]">Location</dt>
                  <dd className="font-medium text-[#302820] text-right">{property.location}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B5B4D]">Property Type</dt>
                  <dd className="font-medium text-[#302820] text-right">{property.propertyType}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B5B4D]">Title Document</dt>
                  <dd className="font-medium text-[#302820] text-right">{property.titleStatus}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B5B4D]">Size &amp; Layout</dt>
                  <dd className="font-medium text-[#302820] text-right tabular-nums">{property.area}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#6B5B4D]">Availability</dt>
                  <dd className="font-medium text-[#302820] text-right">{property.deliveryStatus}</dd>
                </div>
              </dl>

              <div className="pt-2 space-y-3">
                <Link
                  to={`/contact?service=${encodeURIComponent('Property Sales & Acquisitions')}`}
                  className="w-full py-3.5 px-5 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold hover:bg-[#463B30] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Schedule Private Inspection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl(
                    `Hello Newage Home Property Investment, I am interested in ${property.title} (${property.price}) in ${property.location}. I would like to book an inspection.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-lg border border-[#D8C2A5] text-[#302820] text-sm font-medium hover:bg-[#F8F5F0] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Next Property Link */}
        <div className="mt-16 pt-10 border-t border-[#E8DFD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58F79] mb-1">
              Next Listing
            </p>
            <p className="font-serif-display text-2xl font-semibold text-[#302820]">
              {nextProperty.title} · {nextProperty.price}
            </p>
          </div>
          <Link
            to={`/properties/${nextProperty.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#302820] text-[#302820] text-sm font-semibold hover:bg-[#302820] hover:text-[#F8F5F0] transition-colors"
          >
            <span>View Property</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
