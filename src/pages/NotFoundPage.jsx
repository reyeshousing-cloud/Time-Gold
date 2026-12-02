import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '../components/Reveal';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A58F79] mb-3">
          404 · PAGE NOT FOUND
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-medium text-[#302820] mb-4">
          This Space Has Moved or Does Not Exist
        </h1>
        <p className="text-base text-[#6B5B4D] mb-8">
          Return to the Newage Home Property Investment homepage or browse our verified Lagos properties.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold hover:bg-[#463B30] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#302820] text-[#302820] text-sm font-semibold hover:bg-[#F2EAE0] transition-colors"
          >
            <span>Browse Properties</span>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
