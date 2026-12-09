import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, ArrowRight, X, Calendar, Clock, User, ShieldCheck } from 'lucide-react';
import { ARTICLES, BOOKS, Article } from '../data/content';

export default function Insights() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const categories = ['All', 'Agronomy', 'Agribusiness', 'Purpose & Leadership'];

  const filteredArticles = ARTICLES.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || art.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || art.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-24 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="bg-[#18181B] text-[#D4AF37] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block border border-[#D4AF37]/30">
              Knowledge Hub & Publications
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
              Insights, Articles & Published Books
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Explore authoritative articles on greenhouse technology, agricultural monetization, purpose, and my four published books.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#18181B] p-6 rounded-2xl shadow-2xl border border-white/10">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles and resources..."
              className="w-full bg-[#121212] text-white pl-11 pr-4 py-2.5 rounded-xl text-xs sm:text-sm border border-white/20 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D4AF37] text-[#121212] border border-[#D4AF37]'
                    : 'bg-[#121212] text-zinc-300 hover:bg-[#27272A] border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section id="articles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <h2 className="font-serif text-2xl font-bold text-white">Articles & Blog</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <div 
                key={article.id} 
                onClick={() => setActiveArticle(article)}
                className="bg-[#18181B] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col group cursor-pointer hover:border-[#D4AF37]/50 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#D4AF37] text-[#121212] text-xs font-bold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-xs text-zinc-400">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">{article.excerpt}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-300">By {article.author}</span>
                    <span className="text-xs font-bold text-[#D4AF37] flex items-center gap-1">
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Published Books */}
      <section id="books" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <h2 className="font-serif text-2xl font-bold text-white">Published Books & Publications (4)</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BOOKS.map((book) => (
              <div key={book.id} className="bg-[#18181B] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col justify-between">
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={book.coverImage} 
                    alt={book.title} 
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute top-3 right-3 bg-[#121212] text-[#D4AF37] text-xs font-bold px-2.5 py-1 rounded-md border border-[#D4AF37]/30">
                    {book.year}
                  </div>
                </div>
                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg font-bold text-white">{book.title}</h3>
                    <p className="text-xs text-[#D4AF37] font-medium">{book.subtitle}</p>
                  </div>
                  <p className="text-xs text-zinc-400">{book.description}</p>
                  <Link to="/work-with-peace" className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1 pt-2">
                    Order Book Copy <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-[#18181B] text-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/25 relative">
            
            <button 
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
              aria-label="Close article"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-72">
              <img 
                src={activeArticle.image} 
                alt={activeArticle.title} 
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="bg-[#D4AF37] text-[#121212] text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {activeArticle.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                    {activeArticle.title}
                  </h2>
                  <p className="text-xs text-zinc-300 mt-1">By {activeArticle.author} • {activeArticle.date} • {activeArticle.readTime}</p>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="prose max-w-none text-sm text-zinc-300 leading-relaxed whitespace-pre-line">
                {activeArticle.content}
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end">
                <button 
                  onClick={() => setActiveArticle(null)}
                  className="bg-[#D4AF37] text-[#121212] px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#C5A059] transition-colors"
                >
                  Close Article
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
