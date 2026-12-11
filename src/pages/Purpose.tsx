import { Link } from 'react-router-dom';
import { Heart, Sparkles, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Purpose() {
  return (
    <div className="space-y-24 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="bg-[#18181B] text-[#D4AF37] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block border border-[#D4AF37]/30">
              Purpose & Personal Development
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
              Discover Your Purpose & Live Intentionally
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Much like planting a seed in fertile soil, human potential requires intentional cultivation, patience, resilience, and profound self-discovery.
            </p>
          </div>
        </div>
      </section>

      {/* Discovery & Growth */}
      <section id="discovery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#18181B] text-[#D4AF37] px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/30">
              <Sparkles className="w-4 h-4" /> Intentional Living
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Rooted & Resilient: Unlocking Your True Potential
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              In a world obsessed with microwave success and instant gratification, true fulfillment demands weathering the hidden root-building seasons. I guide individuals through personal discovery, breaking free from impostor syndrome, and aligning their professional career with their deepest purpose.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-zinc-300">Core identity and strengths discovery frameworks.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-zinc-300">Overcoming mental barriers and self-limiting beliefs.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-zinc-300">Intentional goal setting and execution roadmaps.</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/3] bg-[#18181B]">
              <img 
                src={`${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_hps6sqhps6sqhps6__1__2e6e15b5.jpeg`} 
                alt="Peace Adaeze speaking on Purpose & Self-Discovery" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-95"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mentorship & Booking */}
      <section id="book-session" className="bg-[#18181B] text-white py-20 scroll-mt-28 border-y border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Mentorship & Coaching</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Book a Purpose Discovery Session
            </h2>
            <p className="text-sm text-zinc-400">
              Schedule a 1-on-1 mentorship or coaching session with Peace Adaeze to gain clarity on your career, entrepreneurial journey, and personal growth.
            </p>
          </div>
          <div className="pt-2">
            <Link 
              to="/work-with-peace" 
              className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-4 rounded-xl text-sm font-bold shadow-xl transition-all inline-flex items-center gap-2"
            >
              Book Coaching Session <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
