import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Instagram, Linkedin, Facebook } from 'lucide-react';
import { BRAND, SERVICES, getWhatsAppUrl } from '../data/siteData';
import { TimegoldMark } from './Navbar';

export default function Footer() {
  return (
    <footer className="bg-[#302820] text-[#F8F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <TimegoldMark light />
              <div>
                <span className="font-serif-display text-2xl font-semibold tracking-[0.12em] text-[#F8F5F0] block leading-none">
                  TIMEGOLD
                </span>
                <span className="text-[11px] tracking-[0.18em] uppercase text-[#D8C2A5] mt-1 block">
                  Building &amp; Interior Decoration
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#D8C2A5]/90 leading-relaxed max-w-sm">
              Lagos-based building construction, luxury interior decoration, and architectural
              space transformation crafted with enduring materials and disciplined artistry.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp TIMEGOLD"
                className="w-10 h-10 rounded-lg border border-[#A58F79]/40 flex items-center justify-center text-[#F8F5F0] hover:bg-[#D8C2A5] hover:text-[#302820] hover:border-[#D8C2A5] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg border border-[#A58F79]/40 flex items-center justify-center text-[#F8F5F0] hover:bg-[#D8C2A5] hover:text-[#302820] hover:border-[#D8C2A5] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg border border-[#A58F79]/40 flex items-center justify-center text-[#F8F5F0] hover:bg-[#D8C2A5] hover:text-[#302820] hover:border-[#D8C2A5] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg border border-[#A58F79]/40 flex items-center justify-center text-[#F8F5F0] hover:bg-[#D8C2A5] hover:text-[#302820] hover:border-[#D8C2A5] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif-display text-lg font-semibold text-[#F8F5F0] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8C2A5]/90">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Our Projects
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif-display text-lg font-semibold text-[#F8F5F0] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8C2A5]/90">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-serif-display text-lg font-semibold text-[#F8F5F0] mb-4">
              Studio Contact
            </h3>
            <ul className="space-y-3.5 text-sm text-[#D8C2A5]/90">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D8C2A5] shrink-0 mt-0.5" />
                <div>
                  <a
                    href={BRAND.phoneHref}
                    className="text-[#F8F5F0] font-medium hover:text-[#D8C2A5] transition-colors tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#A58F79] mt-0.5">{BRAND.studioHours}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D8C2A5] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${BRAND.emailPlaceholder}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND.emailPlaceholder}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D8C2A5] shrink-0 mt-0.5" />
                <span>{BRAND.location}</span>
              </li>
            </ul>
            <div className="mt-5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D8C2A5] text-[#302820] text-xs font-semibold tracking-wide hover:bg-[#E5D4BD] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#A58F79]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C2A5]/75">
          <p>© 2026 TIMEGOLD BUILDING &amp; INTERIOR DECORATION. All Rights Reserved.</p>
          <p>Lagos, Nigeria · Luxury Architecture &amp; Interior Craft</p>
        </div>
      </div>
    </footer>
  );
}
