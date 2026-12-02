import { useState, useEffect, useMemo } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, MessageCircle, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND, SERVICES, PROJECTS, BLOG_ARTICLES, getWhatsAppUrl } from '../data/siteData';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/properties', label: 'Properties' },
  { to: '/about', label: 'About Us' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

function NewageMark({ light = false }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="4"
        stroke={light ? '#D8C2A5' : '#302820'}
        strokeWidth="1.5"
      />
      <path
        d="M9.5 22.5V12.5L16 8L22.5 12.5V22.5"
        stroke={light ? '#F8F5F0' : '#302820'}
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M12.5 22.5V14.5L19.5 22.5V14.5"
        stroke="#A58F79"
        strokeWidth="1.65"
        strokeLinecap="square"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export { NewageMark };

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        services: SERVICES.slice(0, 3),
        projects: PROJECTS.slice(0, 3),
        articles: BLOG_ARTICLES.slice(0, 2),
      };
    }
    return {
      services: SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.shortDesc.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      ),
      projects: PROJECTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.propertyType.toLowerCase().includes(q) ||
          p.titleStatus.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      ),
      articles: BLOG_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ),
    };
  }, [searchQuery]);

  const handleNavigate = (path) => {
    setSearchOpen(false);
    setMobileOpen(false);
    setSearchQuery('');
    navigate(path);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#D8C2A5]/45 shadow-[0_4px_24px_-10px_rgba(48,40,32,0.08)]'
            : 'bg-[#FFFFFF]/92 backdrop-blur-sm border-b border-[#E8DFD3]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            title={BRAND.name}
            aria-label={BRAND.name}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58F79] rounded-md py-1"
          >
            <NewageMark />
            <span className="font-serif-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#302820]">
              {BRAND.shortName}
            </span>
          </Link>

          {/* Zone 2: Primary Nav Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5A4D41]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#302820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58F79] rounded-sm ${
                    isActive ? 'text-[#302820] font-semibold' : ''
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#302820]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Search, WhatsApp & Get a Quote Action */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search services, projects, and articles"
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg text-[#302820] hover:bg-[#F2EAE0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58F79]"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Newage Home Property Investment on WhatsApp"
              title="Chat on WhatsApp"
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg text-[#302820] hover:bg-[#F2EAE0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58F79]"
            >
              <MessageCircle className="w-[18px] h-[18px] stroke-[1.75]" />
            </a>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#302820] text-[#F8F5F0] rounded-lg hover:bg-[#463B30] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58F79]"
            >
              Book Viewing
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg text-[#302820] hover:bg-[#F2EAE0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A58F79]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden bg-white border-t border-[#E8DFD3]"
            >
              <nav aria-label="Mobile navigation" className="px-4 py-5 space-y-1">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#F2EAE0] text-[#302820] font-semibold'
                          : 'text-[#5A4D41] hover:bg-[#F8F5F0] hover:text-[#302820]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="pt-4 border-t border-[#E8DFD3] flex flex-col gap-2.5">
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-3 px-4 text-center text-sm font-semibold bg-[#302820] text-[#F8F5F0] rounded-lg hover:bg-[#463B30] transition-colors"
                  >
                    Book Viewing
                  </Link>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 text-center text-sm font-medium border border-[#D8C2A5] text-[#302820] rounded-lg hover:bg-[#F8F5F0] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp · {BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#302820]/45 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#FFFFFF] rounded-2xl border border-[#D8C2A5]/60 shadow-2xl overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Search Newage Home Property Investment"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E8DFD3]">
                <Search className="w-5 h-5 text-[#A58F79] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search properties, Lagos locations, or investment services..."
                  className="w-full text-base text-[#302820] placeholder-[#A58F79] bg-transparent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 rounded-lg text-[#6B5B4D] hover:bg-[#F2EAE0] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
                {searchResults.services.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A58F79] mb-2.5">
                      Real Estate Services
                    </p>
                    <div className="divide-y divide-[#F2EAE0]">
                      {searchResults.services.map((service) => (
                        <button
                          key={service.slug}
                          type="button"
                          onClick={() => handleNavigate(`/services/${service.slug}`)}
                          className="w-full py-2.5 flex items-center justify-between text-left hover:bg-[#F8F5F0] px-2 rounded-lg transition-colors cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#302820]">{service.title}</p>
                            <p className="text-xs text-[#6B5B4D] line-clamp-1">{service.shortDesc}</p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#A58F79] shrink-0 ml-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.projects.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A58F79] mb-2.5">
                      Properties &amp; Developments
                    </p>
                    <div className="divide-y divide-[#F2EAE0]">
                      {searchResults.projects.map((project) => (
                        <button
                          key={project.slug}
                          type="button"
                          onClick={() => handleNavigate(`/properties/${project.slug}`)}
                          className="w-full py-2.5 flex items-center justify-between text-left hover:bg-[#F8F5F0] px-2 rounded-lg transition-colors cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#302820]">{project.title}</p>
                            <p className="text-xs text-[#6B5B4D]">
                              {project.location} · {project.price}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#A58F79] shrink-0 ml-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.articles.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A58F79] mb-2.5">
                      Journal Articles
                    </p>
                    <div className="divide-y divide-[#F2EAE0]">
                      {searchResults.articles.map((article) => (
                        <button
                          key={article.slug}
                          type="button"
                          onClick={() => handleNavigate(`/blog/${article.slug}`)}
                          className="w-full py-2.5 flex items-center justify-between text-left hover:bg-[#F8F5F0] px-2 rounded-lg transition-colors cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#302820]">{article.title}</p>
                            <p className="text-xs text-[#6B5B4D]">
                              {article.category} · {article.readTime}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#A58F79] shrink-0 ml-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.services.length === 0 &&
                  searchResults.projects.length === 0 &&
                  searchResults.articles.length === 0 && (
                    <p className="text-sm text-[#6B5B4D] py-6 text-center">
                      No matching services, projects, or articles found for &ldquo;{searchQuery}&rdquo;.
                    </p>
                  )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
