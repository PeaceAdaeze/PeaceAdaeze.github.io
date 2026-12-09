import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronDown, Menu, X, Sprout, TrendingUp, Award, Building2, 
  Heart, Users, BookOpen, Briefcase, Mail, ArrowRight, ShieldCheck, Sparkles 
} from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#F8F7F0]/95 backdrop-blur-md shadow-md py-4 md:py-3.5 border-b border-[#B69A5A]/20' 
        : 'bg-[#F8F7F0] py-4 border-b border-[#B69A5A]/15'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#1E201E] flex items-center justify-center text-[#F8F7F0] shadow-md group-hover:scale-105 transition-transform border border-[#B69A5A]">
              <Sprout className="w-5 h-5 text-[#B69A5A]" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1E201E] block">
                PEACE ADAEZE
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#B69A5A] font-semibold block">
                Agronomist & Strategist
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-2">
            
            {/* Home */}
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/') && location.pathname === '/' 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              Home
            </Link>

            {/* About Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('about')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to="/about" 
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/about') 
                    ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                    : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
                }`}
              >
                About <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              {activeDropdown === 'about' && (
                <div className="absolute top-full left-0 w-64 pt-2 animate-fadeIn">
                  <div className="bg-white rounded-xl shadow-2xl border border-[#B69A5A]/30 p-2 space-y-1">
                    <Link to="/about" className="block px-3 py-2 text-xs font-semibold text-[#1E201E] uppercase tracking-wider bg-[#B69A5A]/10 rounded-lg">
                      Meet Peace Adaeze
                    </Link>
                    <Link to="/about#story" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      My Story
                    </Link>
                    <Link to="/about#journey" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Professional Journey
                    </Link>
                    <Link to="/about#education" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Education & Certifications
                    </Link>
                    <Link to="/about#leadership" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Leadership & Impact
                    </Link>
                    <Link to="/about#speaking" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Speaking Engagements
                    </Link>
                    <Link to="/about#cv" className="block px-3 py-2 text-sm text-[#B69A5A] font-medium hover:bg-[#B69A5A]/10 rounded-lg transition-colors flex items-center justify-between">
                      Download My CV <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* My Expertise Mega-Menu */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('expertise')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to="/expertise" 
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/expertise') 
                    ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                    : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
                }`}
              >
                My Expertise <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              {activeDropdown === 'expertise' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[900px] pt-2 animate-fadeIn z-50">
                  <div className="bg-white rounded-2xl shadow-2xl border border-[#B69A5A]/30 p-6 grid grid-cols-3 gap-6">
                    
                    {/* Column 1: Agronomy */}
                    <div className="space-y-4">
                      <div className="relative h-28 rounded-xl overflow-hidden shadow-inner border border-[#B69A5A]/30">
                        <img 
                          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=600" 
                          alt="Agronomy" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E201E]/95 to-transparent flex items-end p-3">
                          <span className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <Sprout className="w-3.5 h-3.5 text-[#B69A5A]" /> Agronomy & Consulting
                          </span>
                        </div>
                      </div>
                      <Link to="/expertise/agronomy" className="block group/link">
                        <h4 className="font-serif font-bold text-base text-[#1E201E] group-hover/link:text-[#B69A5A] transition-colors">
                          Agronomy & Agricultural Consulting
                        </h4>
                        <p className="text-xs text-zinc-600 mt-1">
                          Greenhouse production, hydroponics, fertigation & IPM protocols.
                        </p>
                      </Link>
                      <ul className="space-y-1.5 text-xs text-zinc-700">
                        <li><Link to="/expertise/agronomy#greenhouse" className="hover:text-[#1E201E] hover:underline block py-0.5">• Greenhouse Production</Link></li>
                        <li><Link to="/expertise/agronomy#hydroponics" className="hover:text-[#1E201E] hover:underline block py-0.5">• Hydroponics & Protected Ag</Link></li>
                        <li><Link to="/expertise/agronomy#nutrition" className="hover:text-[#1E201E] hover:underline block py-0.5">• Crop Nutrition & Fertigation</Link></li>
                        <li><Link to="/expertise/agronomy#ipm" className="hover:text-[#1E201E] hover:underline block py-0.5">• Integrated Pest Management</Link></li>
                        <li><Link to="/expertise/agronomy#management" className="hover:text-[#1E201E] hover:underline block py-0.5">• Farm Management & Supervision</Link></li>
                        <li><Link to="/expertise/agronomy#training" className="hover:text-[#1E201E] hover:underline block py-0.5">• Agricultural Training</Link></li>
                      </ul>
                    </div>

                    {/* Column 2: Agribusiness */}
                    <div className="space-y-4">
                      <div className="relative h-28 rounded-xl overflow-hidden shadow-inner border border-[#B69A5A]/30">
                        <img 
                          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=600" 
                          alt="Agribusiness" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E201E]/95 to-transparent flex items-end p-3">
                          <span className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <TrendingUp className="w-3.5 h-3.5 text-[#B69A5A]" /> Monetization & Strategy
                          </span>
                        </div>
                      </div>
                      <Link to="/expertise/agribusiness" className="block group/link">
                        <h4 className="font-serif font-bold text-base text-[#1E201E] group-hover/link:text-[#B69A5A] transition-colors">
                          Agribusiness & Monetization
                        </h4>
                        <p className="text-xs text-zinc-600 mt-1">
                          Business strategy, financial literacy, profitability & scaling.
                        </p>
                      </Link>
                      <ul className="space-y-1.5 text-xs text-zinc-700">
                        <li><Link to="/expertise/agribusiness#monetization" className="hover:text-[#1E201E] hover:underline block py-0.5">• Agricultural Monetization</Link></li>
                        <li><Link to="/expertise/agribusiness#strategy" className="hover:text-[#1E201E] hover:underline block py-0.5">• Agribusiness Strategy</Link></li>
                        <li><Link to="/expertise/agribusiness#models" className="hover:text-[#1E201E] hover:underline block py-0.5">• Agricultural Business Models</Link></li>
                        <li><Link to="/expertise/agribusiness#literacy" className="hover:text-[#1E201E] hover:underline block py-0.5">• Financial Literacy & Unit Economics</Link></li>
                        <li><Link to="/expertise/agribusiness#profitability" className="hover:text-[#1E201E] hover:underline block py-0.5">• Farm Profitability & Scaling</Link></li>
                        <li><Link to="/expertise/agribusiness#mentorship" className="hover:text-[#1E201E] hover:underline block py-0.5">• Agribusiness Mentorship</Link></li>
                      </ul>
                    </div>

                    {/* Column 3: Influence & Education */}
                    <div className="space-y-4">
                      <div className="relative h-28 rounded-xl overflow-hidden shadow-inner border border-[#B69A5A]/30">
                        <img 
                          src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600" 
                          alt="Influence" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E201E]/95 to-transparent flex items-end p-3">
                          <span className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-[#B69A5A]" /> Influence & Thought
                          </span>
                        </div>
                      </div>
                      <Link to="/expertise/influence" className="block group/link">
                        <h4 className="font-serif font-bold text-base text-[#1E201E] group-hover/link:text-[#B69A5A] transition-colors">
                          Agribusiness Influence
                        </h4>
                        <p className="text-xs text-zinc-600 mt-1">
                          Education, digital influence, publications & keynote speaking.
                        </p>
                      </Link>
                      <ul className="space-y-1.5 text-xs text-zinc-700">
                        <li><Link to="/expertise/influence#education" className="hover:text-[#1E201E] hover:underline block py-0.5">• Agricultural Education</Link></li>
                        <li><Link to="/expertise/influence#digital" className="hover:text-[#1E201E] hover:underline block py-0.5">• Digital Influence (18K+ Community)</Link></li>
                        <li><Link to="/expertise/influence#thought" className="hover:text-[#1E201E] hover:underline block py-0.5">• Thought Leadership</Link></li>
                        <li><Link to="/expertise/influence#speaking" className="hover:text-[#1E201E] hover:underline block py-0.5">• Speaking & Masterclasses</Link></li>
                        <li><Link to="/expertise/influence#publications" className="hover:text-[#1E201E] hover:underline block py-0.5">• Books & Publications</Link></li>
                        <li><Link to="/expertise/influence#youth" className="hover:text-[#1E201E] hover:underline block py-0.5">• Youth in Agriculture</Link></li>
                      </ul>
                    </div>

                  </div>
                </div>
              )}
            </div>

            {/* Portfolio Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('portfolio')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to="/portfolio" 
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/portfolio') 
                    ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                    : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
                }`}
              >
                Portfolio <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              {activeDropdown === 'portfolio' && (
                <div className="absolute top-full left-0 w-64 pt-2 animate-fadeIn">
                  <div className="bg-white rounded-xl shadow-2xl border border-[#B69A5A]/30 p-2 space-y-1">
                    <Link to="/portfolio" className="block px-3 py-2 text-xs font-semibold text-[#1E201E] uppercase tracking-wider bg-[#B69A5A]/10 rounded-lg">
                      All Projects Gallery
                    </Link>
                    <Link to="/portfolio?cat=Agricultural+Projects" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Agricultural Projects
                    </Link>
                    <Link to="/portfolio?cat=Greenhouse+Projects" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Greenhouse Projects
                    </Link>
                    <Link to="/portfolio?cat=Agribusiness+Consulting" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Agribusiness Consulting
                    </Link>
                    <Link to="/portfolio?cat=Training+%26+Mentorship" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Training & Mentorship
                    </Link>
                    <Link to="/portfolio?cat=Impact+Projects" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Impact Projects
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Kaloné Food */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('kalone')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to="/kalone-food" 
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/kalone-food') 
                    ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                    : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
                }`}
              >
                Kaloné Food <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              {activeDropdown === 'kalone' && (
                <div className="absolute top-full left-0 w-64 pt-2 animate-fadeIn">
                  <div className="bg-white rounded-xl shadow-2xl border border-[#B69A5A]/30 p-2 space-y-1">
                    <Link to="/kalone-food" className="block px-3 py-2 text-xs font-semibold text-[#1E201E] uppercase tracking-wider bg-[#B69A5A]/10 rounded-lg">
                      About Kaloné Food
                    </Link>
                    <Link to="/kalone-food#products" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Our Products
                    </Link>
                    <Link to="/kalone-food#processing" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Food Processing
                    </Link>
                    <Link to="/kalone-food#packaging" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Packaging & Branding
                    </Link>
                    <Link to="/kalone-food#partnerships" className="block px-3 py-2 text-sm text-[#B69A5A] font-medium hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Business Partnerships
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Purpose */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('purpose')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to="/purpose" 
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/purpose') 
                    ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                    : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
                }`}
              >
                Purpose <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              {activeDropdown === 'purpose' && (
                <div className="absolute top-full left-0 w-64 pt-2 animate-fadeIn">
                  <div className="bg-white rounded-xl shadow-2xl border border-[#B69A5A]/30 p-2 space-y-1">
                    <Link to="/purpose" className="block px-3 py-2 text-xs font-semibold text-[#1E201E] uppercase tracking-wider bg-[#B69A5A]/10 rounded-lg">
                      Discover Your Purpose
                    </Link>
                    <Link to="/purpose#discovery" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Self-Discovery & Growth
                    </Link>
                    <Link to="/purpose#leadership" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Leadership Development
                    </Link>
                    <Link to="/purpose#mentorship" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Mentorship Programmes
                    </Link>
                    <Link to="/purpose#book-session" className="block px-3 py-2 text-sm text-[#B69A5A] font-medium hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Book a Session
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* B.A.N.K. of A Woman */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('bank')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to="/bank-of-a-woman" 
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/bank-of-a-woman') 
                    ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                    : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
                }`}
              >
                B.A.N.K. <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              {activeDropdown === 'bank' && (
                <div className="absolute top-full left-0 w-64 pt-2 animate-fadeIn">
                  <div className="bg-white rounded-xl shadow-2xl border border-[#B69A5A]/30 p-2 space-y-1">
                    <Link to="/bank-of-a-woman" className="block px-3 py-2 text-xs font-semibold text-[#1E201E] uppercase tracking-wider bg-[#B69A5A]/10 rounded-lg">
                      About Initiative (1,000+ Empowered)
                    </Link>
                    <Link to="/bank-of-a-woman#vision" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Vision & Mission
                    </Link>
                    <Link to="/bank-of-a-woman#literacy" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Financial Literacy
                    </Link>
                    <Link to="/bank-of-a-woman#programmes" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Programmes & Events
                    </Link>
                    <Link to="/bank-of-a-woman#partnerships" className="block px-3 py-2 text-sm text-[#B69A5A] font-medium hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Partnerships & Sponsorship
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Insights */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('insights')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to="/insights" 
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/insights') 
                    ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                    : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
                }`}
              >
                Insights <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </Link>

              {activeDropdown === 'insights' && (
                <div className="absolute top-full left-0 w-64 pt-2 animate-fadeIn">
                  <div className="bg-white rounded-xl shadow-2xl border border-[#B69A5A]/30 p-2 space-y-1">
                    <Link to="/insights" className="block px-3 py-2 text-xs font-semibold text-[#1E201E] uppercase tracking-wider bg-[#B69A5A]/10 rounded-lg">
                      Content Hub
                    </Link>
                    <Link to="/insights#articles" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Articles & Blog
                    </Link>
                    <Link to="/insights#books" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Books & Publications
                    </Link>
                    <Link to="/insights#media" className="block px-3 py-2 text-sm text-[#252A25] hover:bg-[#B69A5A]/10 rounded-lg transition-colors">
                      Media Features
                    </Link>
                  </div>
                </div>
              )}
            </div>

          </nav>

          {/* Right CTA */}
          <div className="hidden xl:flex items-center gap-3">
            <Link 
              to="/contact" 
              className="p-2 text-[#1E201E] hover:bg-[#B69A5A]/10 rounded-full transition-colors"
              title="Contact Peace"
            >
              <Mail className="w-5 h-5" />
            </Link>
            <Link 
              to="/work-with-peace" 
              className="bg-[#1E201E] text-[#F8F7F0] px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg hover:bg-[#1E201E]/90 transition-all transform hover:-translate-y-0.5 flex items-center gap-2 border border-[#B69A5A]/50"
            >
              Work With Peace <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-2">
            <Link 
              to="/work-with-peace" 
              className="bg-[#1E201E] text-[#F8F7F0] px-3 py-1.5 rounded-lg text-xs font-semibold"
            >
              Work With Peace
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-[#1E201E]/10 text-[#1E201E] hover:bg-[#1E201E]/20 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-[#F8F7F0] border-b border-[#1E201E]/20 shadow-2xl max-h-[85vh] overflow-y-auto animate-fadeIn">
          <div className="p-6 space-y-4">
            
            <Link 
              to="/" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              Home
            </Link>

            <div>
              <button 
                onClick={() => setMobileAccordion(mobileAccordion === 'about' ? null : 'about')}
                className="w-full flex items-center justify-between font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
              >
                <span>About</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileAccordion === 'about' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'about' && (
                <div className="pl-4 py-2 space-y-2 bg-[#B69A5A]/10 rounded-xl mt-2">
                  <Link to="/about" className="block text-sm font-medium text-[#1E201E]">Meet Peace Adaeze</Link>
                  <Link to="/about#story" className="block text-sm text-[#252A25]">My Story</Link>
                  <Link to="/about#journey" className="block text-sm text-[#252A25]">Professional Journey</Link>
                  <Link to="/about#education" className="block text-sm text-[#252A25]">Education & Certifications</Link>
                  <Link to="/about#leadership" className="block text-sm text-[#252A25]">Leadership & Impact</Link>
                  <Link to="/about#cv" className="block text-sm font-semibold text-[#B69A5A]">Download CV</Link>
                </div>
              )}
            </div>

            <div>
              <button 
                onClick={() => setMobileAccordion(mobileAccordion === 'expertise' ? null : 'expertise')}
                className="w-full flex items-center justify-between font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
              >
                <span>My Expertise</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileAccordion === 'expertise' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'expertise' && (
                <div className="pl-4 py-2 space-y-3 bg-[#B69A5A]/10 rounded-xl mt-2">
                  <Link to="/expertise/agronomy" className="block font-semibold text-sm text-[#1E201E]">1. Agronomy & Consulting</Link>
                  <div className="pl-3 space-y-1 text-xs text-[#252A25]">
                    <Link to="/expertise/agronomy#greenhouse" className="block py-1">• Greenhouse Production</Link>
                    <Link to="/expertise/agronomy#hydroponics" className="block py-1">• Hydroponics & Protected Ag</Link>
                    <Link to="/expertise/agronomy#nutrition" className="block py-1">• Crop Nutrition & Fertigation</Link>
                  </div>
                  <Link to="/expertise/agribusiness" className="block font-semibold text-sm text-[#1E201E] pt-1">2. Agribusiness & Monetization</Link>
                  <div className="pl-3 space-y-1 text-xs text-[#252A25]">
                    <Link to="/expertise/agribusiness#monetization" className="block py-1">• Agricultural Monetization</Link>
                    <Link to="/expertise/agribusiness#strategy" className="block py-1">• Agribusiness Strategy</Link>
                    <Link to="/expertise/agribusiness#profitability" className="block py-1">• Farm Profitability</Link>
                  </div>
                  <Link to="/expertise/influence" className="block font-semibold text-sm text-[#1E201E] pt-1">3. Agribusiness Influence</Link>
                  <div className="pl-3 space-y-1 text-xs text-[#252A25]">
                    <Link to="/expertise/influence#education" className="block py-1">• Agricultural Education</Link>
                    <Link to="/expertise/influence#digital" className="block py-1">• Digital Influence (18K+)</Link>
                    <Link to="/expertise/influence#speaking" className="block py-1">• Speaking & Training</Link>
                  </div>
                </div>
              )}
            </div>

            <div>
              <button 
                onClick={() => setMobileAccordion(mobileAccordion === 'portfolio' ? null : 'portfolio')}
                className="w-full flex items-center justify-between font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
              >
                <span>Portfolio</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileAccordion === 'portfolio' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'portfolio' && (
                <div className="pl-4 py-2 space-y-2 bg-[#B69A5A]/10 rounded-xl mt-2">
                  <Link to="/portfolio" className="block text-sm font-medium text-[#1E201E]">All Projects</Link>
                  <Link to="/portfolio?cat=Greenhouse+Projects" className="block text-sm text-[#252A25]">Greenhouse Projects</Link>
                  <Link to="/portfolio?cat=Agricultural+Projects" className="block text-sm text-[#252A25]">Agricultural Projects</Link>
                  <Link to="/portfolio?cat=Agribusiness+Consulting" className="block text-sm text-[#252A25]">Agribusiness Consulting</Link>
                </div>
              )}
            </div>

            <div>
              <button 
                onClick={() => setMobileAccordion(mobileAccordion === 'kalone' ? null : 'kalone')}
                className="w-full flex items-center justify-between font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
              >
                <span>Kaloné Food</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileAccordion === 'kalone' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'kalone' && (
                <div className="pl-4 py-2 space-y-2 bg-[#B69A5A]/10 rounded-xl mt-2">
                  <Link to="/kalone-food" className="block text-sm font-medium text-[#1E201E]">About Kaloné Food</Link>
                  <Link to="/kalone-food#products" className="block text-sm text-[#252A25]">Our Products</Link>
                  <Link to="/kalone-food#processing" className="block text-sm text-[#252A25]">Food Processing</Link>
                  <Link to="/kalone-food#partnerships" className="block text-sm font-semibold text-[#B69A5A]">Business Partnerships</Link>
                </div>
              )}
            </div>

            <div>
              <button 
                onClick={() => setMobileAccordion(mobileAccordion === 'purpose' ? null : 'purpose')}
                className="w-full flex items-center justify-between font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
              >
                <span>Purpose</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileAccordion === 'purpose' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'purpose' && (
                <div className="pl-4 py-2 space-y-2 bg-[#B69A5A]/10 rounded-xl mt-2">
                  <Link to="/purpose" className="block text-sm font-medium text-[#1E201E]">Discover Your Purpose</Link>
                  <Link to="/purpose#discovery" className="block text-sm text-[#252A25]">Self-Discovery & Growth</Link>
                  <Link to="/purpose#mentorship" className="block text-sm text-[#252A25]">Mentorship Programmes</Link>
                  <Link to="/purpose#book-session" className="block text-sm font-semibold text-[#B69A5A]">Book a Session</Link>
                </div>
              )}
            </div>

            <div>
              <button 
                onClick={() => setMobileAccordion(mobileAccordion === 'bank' ? null : 'bank')}
                className="w-full flex items-center justify-between font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
              >
                <span>B.A.N.K. of A Woman</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileAccordion === 'bank' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'bank' && (
                <div className="pl-4 py-2 space-y-2 bg-[#B69A5A]/10 rounded-xl mt-2">
                  <Link to="/bank-of-a-woman" className="block text-sm font-medium text-[#1E201E]">About Initiative (1,000+ Empowered)</Link>
                  <Link to="/bank-of-a-woman#literacy" className="block text-sm text-[#252A25]">Financial Literacy</Link>
                  <Link to="/bank-of-a-woman#partnerships" className="block text-sm font-semibold text-[#B69A5A]">Partnerships & Sponsorship</Link>
                </div>
              )}
            </div>

            <Link 
              to="/insights" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              Insights & Articles
            </Link>

            <div className="pt-2">
              <Link 
                to="/work-with-peace" 
                className="w-full bg-[#1E201E] text-[#F8F7F0] py-3 rounded-xl font-bold text-center block shadow-lg flex items-center justify-center gap-2 border border-[#B69A5A]"
              >
                Work With Peace <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
