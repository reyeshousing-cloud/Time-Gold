import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Clock,
  Layers,
} from 'lucide-react';
import { SERVICES, PROJECTS, getWhatsAppUrl } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="font-serif-display text-4xl text-[#302820] mb-4">
            Service Not Found
          </h1>
          <p className="text-[#6B5B4D] mb-8">
            The service you are looking for is unavailable or has moved.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <PageTransition>
      {/* Breadcrumb & Hero */}
      <section className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B5B4D] hover:text-[#302820] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A58F79] mb-3">
                <span>{service.category}</span>
                <span aria-hidden="true">·</span>
                <span>Lagos, Nigeria</span>
              </div>
              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08] mb-5">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#5A4D41] leading-relaxed mb-8">
                {service.overview}
              </p>

              <div className="flex flex-wrap items-center gap-6 py-5 border-y border-[#D8C2A5]/70 mb-8 text-sm text-[#302820]">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#A58F79]" />
                  <span>
                    <strong className="font-semibold">Timeline:</strong> {service.timeline}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-[#A58F79]" />
                  <span>
                    <strong className="font-semibold">Scope:</strong> End-to-End Supervision
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold hover:bg-[#463B30] transition-colors"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl(
                    `Hello Newage Home Property Investment, I would like to enquire about your ${service.title} service.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#302820]/30 bg-white/70 text-[#302820] text-sm font-medium hover:bg-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D8C2A5]/50">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & 4-Step Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] p-8 h-full">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58F79] mb-2">
                WHAT IS INCLUDED
              </p>
              <h2 className="font-serif-display text-3xl font-medium text-[#302820] mb-6">
                Key Deliverables
              </h2>
              <ul className="space-y-4">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#5A4D41] leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#A58F79] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58F79] mb-2">
              HOW WE WORK
            </p>
            <h2 className="font-serif-display text-3xl font-medium text-[#302820] mb-8">
              Our Execution Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.process.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#FFFFFF] rounded-xl border border-[#E8DFD3] p-6"
                >
                  <span className="font-serif-display text-2xl font-semibold text-[#A58F79] tabular-nums">
                    {item.step}.
                  </span>
                  <h3 className="font-serif-display text-xl font-semibold text-[#302820] mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#6B5B4D] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related Projects & Other Services */}
      <section className="bg-[#FFFFFF] border-t border-[#E8DFD3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58F79] mb-2">
                FEATURED LISTINGS
              </p>
              <h2 className="font-serif-display text-3xl font-medium text-[#302820]">
                Featured Properties
              </h2>
            </div>
            <Link
              to="/properties"
              className="text-sm font-semibold text-[#302820] hover:text-[#6B5B4D] inline-flex items-center gap-1.5"
            >
              <span>All Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/properties/${project.slug}`}
                className="group bg-[#F8F5F0] rounded-xl border border-[#E8DFD3] overflow-hidden block"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={project.heroImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#6B5B4D] mb-1">
                    {project.location} · {project.price}
                  </p>
                  <h3 className="font-serif-display text-2xl font-semibold text-[#302820]">
                    {project.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="pt-10 border-t border-[#E8DFD3]">
            <h3 className="font-serif-display text-2xl font-medium text-[#302820] mb-6">
              Explore More Newage Home Property Investment Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="p-5 rounded-xl bg-[#F8F5F0] border border-[#E8DFD3] hover:border-[#A58F79] transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-[#A58F79]">{rel.category}</p>
                    <p className="font-serif-display text-xl font-semibold text-[#302820]">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#302820] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
