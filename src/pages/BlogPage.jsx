import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';
import { PageTransition, Reveal } from '../components/Reveal';
import CtaBanner from '../components/CtaBanner';

const BLOG_CATEGORIES = [
  'All Articles',
  'Market Insights',
  'Legal & Titles',
  'Investment Strategy',
  'Buyer Guide',
  'Commercial',
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');

  const articles =
    selectedCategory === 'All Articles'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  const featuredArticle = articles[0];
  const remainingArticles = articles.slice(1);

  return (
    <PageTransition>
      <section className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6B5B4D] mb-3">
              THE NEWAGE JOURNAL
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08] max-w-3xl mb-5">
              Market Insights, Property Guides &amp; Investment Strategy
            </h1>
            <p className="text-base sm:text-lg text-[#5A4D41] max-w-2xl leading-relaxed">
              Practical intelligence from our Lagos real estate advisory desk on property
              titles, rental yields, and high-growth residential and commercial corridors.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFFFFF] border border-[#E8DFD3] rounded-xl mb-12 w-fit max-w-full">
          {BLOG_CATEGORIES.map((category) => (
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

        {/* Featured Lead Article */}
        {featuredArticle && (
          <Reveal className="mb-12">
            <Link
              to={`/blog/${featuredArticle.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] overflow-hidden hover:shadow-[0_14px_36px_-14px_rgba(48,40,32,0.12)] transition-shadow duration-300"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#F2EAE0]">
                <ImageWithFallback
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-[#A58F79] font-medium mb-3">
                  <span>{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#302820] leading-tight mb-4 group-hover:text-[#6B5B4D] transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-sm sm:text-base text-[#5A4D41] leading-relaxed mb-6">
                  {featuredArticle.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#302820]">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Remaining Articles Grid */}
        {remainingArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {remainingArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.05}>
                <Link
                  to={`/blog/${article.slug}`}
                  className="group flex flex-col h-full bg-[#FFFFFF] rounded-xl border border-[#E8DFD3] overflow-hidden hover:shadow-[0_12px_32px_-12px_rgba(48,40,32,0.12)] transition-shadow duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#F2EAE0]">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#A58F79] font-medium mb-2.5">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#302820] mb-3 group-hover:text-[#6B5B4D] transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-sm text-[#6B5B4D] leading-relaxed flex-1 mb-5">
                      {article.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#302820]">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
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
