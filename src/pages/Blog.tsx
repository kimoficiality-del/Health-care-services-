import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Stethoscope, 
  Calendar, 
  User, 
  ArrowRight,
  TrendingUp,
  Search,
  Tag
} from 'lucide-react';
import { Input } from '@/components/ui/input';

const Blog = () => {
  const posts = [
    {
      title: "Crisis Management: A Warrior's Guide",
      excerpt: "Essential steps to take during the onset of a vaso-occlusive crisis. Learn how to stay prepared.",
      category: "Health",
      date: "May 15, 2024",
      author: "Dr. Amy Chen",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Nutrition for Better Blood Health",
      excerpt: "Discover the Superfoods that support red blood cell production and overall wellness for SCD.",
      category: "Nutrition",
      date: "May 10, 2024",
      author: "Sarah Brown, RD",
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d357?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Mental Health and Chronic Illness",
      excerpt: "Addressing the psychological impact of living with sickle cell disease and strategies for resilience.",
      category: "Awareness",
      date: "May 05, 2024",
      author: "John Wilson, MSW",
      image: "https://images.unsplash.com/photo-1527137342181-19aab11a8ee1?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold font-display mb-4">Health Blog & Tips</h1>
            <p className="text-slate-500 text-lg">Reliable medical information and practical wellness advice curated by experts.</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input className="pl-10 rounded-full border-slate-200" placeholder="Search articles..." />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-12">
            {posts.map((post, i) => (
              <article key={i} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 group flex flex-col md:flex-row h-full md:h-[300px]">
                <div className="md:w-2/5 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="md:w-3/5 p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <span className="text-brand-purple bg-purple-50 px-2 py-0.5 rounded">{post.category}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-purple transition-colors leading-tight">{post.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                  <Button variant="ghost" className="w-fit p-0 text-brand-purple hover:bg-transparent group-hover:gap-2 transition-all">
                    Read article <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-brand-purple" />
                Popular Topics
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Crisis Care', 'Diet', 'Genetics', 'Community', 'Blood Donation', 'Mental Health', 'Youth', 'New Research'].map(tag => (
                  <button key={tag} className="px-4 py-2 rounded-full bg-slate-100 text-xs font-medium text-slate-600 hover:bg-brand-purple hover:text-white transition-all">
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-brand-purple p-8 rounded-3xl text-white relative overflow-hidden">
              <Sparkles className="absolute -top-4 -right-4 w-24 h-24 text-white/10" />
              <h3 className="text-lg font-bold mb-2">Warrior Newsletter</h3>
              <p className="text-xs text-purple-100 mb-6">Get the latest health tips and community news delivered to your inbox.</p>
              <Input className="bg-white/10 border-transparent text-white placeholder:text-purple-200 mb-3" placeholder="your@email.com" />
              <Button className="w-full bg-white text-brand-purple hover:bg-purple-50">Subscribe</Button>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6">Expert Contributors</h3>
              <div className="space-y-4">
                {[
                  { name: "Dr. Amy Chen", specialty: "Hematologist" },
                  { name: "Sarah Brown, RD", specialty: "Nutritionist" },
                ].map((expert, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                      <User className="text-slate-400 w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{expert.name}</p>
                      <p className="text-[10px] text-slate-400">{expert.specialty}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Blog;

import { Sparkles } from 'lucide-react';
