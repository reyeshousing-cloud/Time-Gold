import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { BLOG_ARTICLES, getWhatsAppUrl } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

export default function BlogArticlePage() {
  const { slug } = useParams();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="font-serif-display text-4xl text-[#302820] mb-4">
            Article Not Found
          </h1>
          <p className="text-[#6B5B4D] mb-8">
            That editorial article could not be located in our journal.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <PageTransition>
      <article>
        {/* Header */}
        <header className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-14 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B5B4D] hover:text-[#302820] mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Journal</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#6B5B4D] mb-4">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.author}</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08] mb-6">
              {article.title}
            </h1>
            <p className="text-lg text-[#5A4D41] leading-relaxed">{article.excerpt}</p>
          </div>
        </header>

        {/* Featured Image */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 pt-10">
          <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#E8DFD3] aspect-[16/9]">
            <ImageWithFallback
              src={article.image}
              alt={article.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-10">
          {article.sections.map((section) => (
            <Reveal key={section.heading}>
              <section className="space-y-3">
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#302820]">
                  {section.heading}
                </h2>
                <p className="text-base sm:text-[17px] text-[#5A4D41] leading-[1.8]">
                  {section.body}
                </p>
              </section>
            </Reveal>
          ))}

          {/* Consultation Box */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A58F79] mb-1">
                EXPLORING LAGOS REAL ESTATE?
              </p>
              <h3 className="font-serif-display text-2xl font-semibold text-[#302820]">
                Speak with a Newage Property Advisor
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="px-5 py-3 rounded-lg bg-[#302820] text-[#F8F5F0] text-xs font-semibold hover:bg-[#463B30] transition-colors"
              >
                Book Consultation
              </Link>
              <a
                href={getWhatsAppUrl(
                  `Hello Newage Home Property Investment, I read "${article.title}" and would like to discuss property opportunities.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-lg border border-[#D8C2A5] text-[#302820] text-xs font-medium hover:bg-[#F8F5F0] transition-colors inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <section className="bg-[#FFFFFF] border-t border-[#E8DFD3] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-serif-display text-3xl font-medium text-[#302820]">
                Continue Reading
              </h2>
              <Link
                to="/blog"
                className="text-sm font-semibold text-[#302820] hover:text-[#6B5B4D] inline-flex items-center gap-1.5"
              >
                <span>All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="group flex flex-col bg-[#F8F5F0] rounded-xl border border-[#E8DFD3] overflow-hidden"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <ImageWithFallback
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-[#A58F79] mb-2">
                      {rel.category} · {rel.readTime}
                    </p>
                    <h3 className="font-serif-display text-2xl font-semibold text-[#302820] group-hover:text-[#6B5B4D] transition-colors">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>

      <CtaBanner />
    </PageTransition>
  );
}
