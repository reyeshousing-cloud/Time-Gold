import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { IMAGES, getWhatsAppUrl } from '../data/siteData';
import ImageWithFallback from './ImageWithFallback';
import { Reveal } from './Reveal';

export default function CtaBanner({
  heading = 'Ready to Secure Your Next Property?',
  subtext = 'Speak with our Lagos real estate advisors to schedule a private viewing, verify a title, or explore investment opportunities.',
  image = IMAGES.waterfrontTowers,
}) {
  return (
    <section className="relative overflow-hidden bg-[#302820]">
      <div className="absolute inset-0">
        <ImageWithFallback
          src={image}
          alt="Luxury residential development by Newage Home Property Investment"
          className="w-full h-full object-cover opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#302820]/90 via-[#302820]/75 to-[#302820]/55"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C2A5] mb-4">
            Schedule A Consultation
          </p>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-medium text-[#F8F5F0] leading-[1.12] mb-5">
            {heading}
          </h2>
          <p className="text-base sm:text-lg text-[#F2EAE0]/90 leading-relaxed mb-8 max-w-xl">
            {subtext}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#F8F5F0] text-[#302820] text-sm font-semibold hover:bg-[#D8C2A5] transition-colors whitespace-nowrap"
            >
              <span>Book a Private Viewing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-[#D8C2A5]/70 bg-[#302820]/50 text-[#F8F5F0] text-sm font-medium hover:bg-[#D8C2A5] hover:text-[#302820] hover:border-[#D8C2A5] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat With Us on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
