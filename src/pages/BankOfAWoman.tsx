import { Link } from 'react-router-dom';
import { Users, Heart, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { BANK_PROGRAMMES } from '../data/content';
import AnimatedCounter from '../components/AnimatedCounter';

export default function BankOfAWoman() {
  return (
    <div className="space-y-24 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#18181B] via-[#121212] to-[#121212] text-white py-20 relative overflow-hidden border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#121212] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Users className="w-4 h-4" /> Global Social Impact Initiative
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                B.A.N.K. of A Woman — Empowering Females & Youth
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                Founded by Peace Adaeze Anyaeriuba, B.A.N.K. of A Woman has successfully empowered over 1,000+ women and girls through financial literacy, leadership training, and agro-processing cooperative models.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="#programmes" 
                  className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all"
                >
                  Our Programmes
                </a>
                <Link 
                  to="/work-with-peace" 
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all"
                >
                  Partner & Sponsor
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/3] bg-white p-6 flex items-center justify-center relative group">
                <img 
                  src={`${import.meta.env.BASE_URL}assets/aistudio/IMG-20261210-WA0063_2edae5af.jpg`} 
                  alt="B.A.N.K. of A Woman Logo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-center">
                  <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider block">Official Initiative Brand & Crest</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section className="bg-[#18181B] py-12 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-[#121212] p-6 rounded-2xl shadow-2xl border border-white/10 space-y-1">
              <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                <AnimatedCounter value="1,000+" />
              </span>
              <span className="text-xs text-zinc-400 uppercase tracking-wider block">Women & Youth Empowered</span>
            </div>
            <div className="bg-[#121212] p-6 rounded-2xl shadow-2xl border border-white/10 space-y-1">
              <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                <AnimatedCounter value="12+" />
              </span>
              <span className="text-xs text-zinc-400 uppercase tracking-wider block">Agro-Processing Cooperatives</span>
            </div>
            <div className="bg-[#121212] p-6 rounded-2xl shadow-2xl border border-white/10 space-y-1">
              <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                <AnimatedCounter value="N20M+" />
              </span>
              <span className="text-xs text-zinc-400 uppercase tracking-wider block">Cooperative Savings & Grants</span>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Capacity Building</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Our Empowerment Programmes
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Equipping women with financial literacy, STEM in agriculture, and micro-enterprise resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BANK_PROGRAMMES.map((prog, idx) => (
            <div key={idx} className="bg-[#18181B] rounded-2xl p-8 shadow-2xl border border-white/10 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="inline-block bg-[#121212] text-[#D4AF37] text-xs font-bold px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  {prog.reach}
                </div>
                <h3 className="font-serif text-xl font-bold text-white">{prog.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{prog.description}</p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <Link to="/work-with-peace" className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1">
                  Support This Initiative <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sponsorship CTA */}
      <section id="partnerships" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="bg-[#18181B] text-white rounded-3xl p-12 text-center space-y-6 shadow-2xl border border-[#D4AF37]/30">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Sponsorship & Collaboration</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Partner With B.A.N.K. of A Woman
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Join hands with us to scale our impact across grassroots communities, fund micro-grants, and train thousands more women.
          </p>
          <div className="pt-2">
            <Link 
              to="/work-with-peace" 
              className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all inline-flex items-center gap-2"
            >
              Get Involved Today <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
