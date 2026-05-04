import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUpdates } from '../hooks/useUpdates';
import { format } from 'date-fns';

const IMAGES = {
  hero: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/hero-youth-nature-9dfbce91-1777912989612.webp",
  impact: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/impact-bg-c7588bde-1777912990784.webp"
};

const Home = () => {
  const { updates, loading, error } = useUpdates();

  const safeFormatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'No date';
      return format(date, 'MMM dd, yyyy');
    } catch (e) {
      return 'No date';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={IMAGES.hero} 
            alt="Youth in Nature" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#76A552]/10 text-[#76A552] text-sm font-bold mb-8">
                Empowering the Next Generation
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-[0.9] text-[#204E59] tracking-tighter">
                Rooted in <span className="text-[#76A552]">Identity.</span> <br />
                Defined by <span className="text-[#E89424]">Agency.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-700 mb-12 max-w-2xl leading-relaxed">
                A youth-focused initiative empowering this generation of adolescents and young adults to lead through self-awareness and character development.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button asChild size="lg" className="bg-[#204E59] hover:bg-[#204E59]/90 text-white rounded-2xl h-20 px-12 text-xl font-black shadow-2xl transition-all hover:-translate-y-1">
                  <Link to="/who-we-are">Our Journey</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white/50 backdrop-blur-sm border-2 border-[#204E59] text-[#204E59] hover:bg-[#204E59] hover:text-white rounded-2xl h-20 px-12 text-xl font-black transition-all hover:-translate-y-1">
                  <Link to="/get-involved">Join the Movement</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Summary */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-16 rounded-[4rem] bg-[#76A552]/5 border-2 border-[#76A552]/10 relative overflow-hidden group"
            >
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#76A552]/10 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
              <div className="w-20 h-20 rounded-2xl bg-[#76A552] flex items-center justify-center text-white mb-10 shadow-xl">
                <Globe size={40} />
              </div>
              <h2 className="text-5xl font-black mb-8 text-[#204E59]">Our Vision</h2>
              <p className="text-2xl text-slate-700 leading-relaxed font-medium">
                To foster a generation not defined by their circumstances but by their choices — leading lives marked by excellence, emotional stability and social impact.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-16 rounded-[4rem] bg-[#E89424]/5 border-2 border-[#E89424]/10 relative overflow-hidden group"
            >
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#E89424]/10 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
              <div className="w-20 h-20 rounded-2xl bg-[#E89424] flex items-center justify-center text-white mb-10 shadow-xl">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-5xl font-black mb-8 text-[#204E59]">Our Mission</h2>
              <p className="text-2xl text-slate-700 leading-relaxed font-medium">
                To empower the next generation with the emotional intelligence and personal responsibility they need to succeed. We build lasting resilience for a confident journey into adulthood.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest Updates Section */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <h2 className="text-5xl md:text-6xl font-black text-[#204E59] mb-6">Latest Updates</h2>
              <p className="text-xl text-slate-600 max-w-xl">Stay informed about our recent activities, milestones, and stories from the field.</p>
            </div>
            <Button variant="ghost" asChild className="text-[#204E59] font-black text-lg hover:bg-[#204E59]/5 gap-2 px-8 h-14 rounded-xl">
              <Link to="/programs">View All Activities <ArrowRight size={20} /></Link>
            </Button>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-10">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-[500px] bg-slate-200 animate-pulse rounded-[3rem]"></div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-white p-20 rounded-[4rem] text-center shadow-sm border border-red-50">
              <p className="text-2xl text-red-400 font-medium">Something went wrong while fetching updates.</p>
              <p className="text-slate-400 mt-2">{error}</p>
            </div>
          ) : updates.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-10">
              {updates.slice(0, 3).map((update, i) => (
                <motion.div
                  key={update.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all group"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={update.image_url || IMAGES.impact} 
                      alt={update.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-[#204E59]">
                      {safeFormatDate(update.created_at)}
                    </div>
                  </div>
                  <div className="p-10">
                    <h3 className="text-2xl font-black text-[#204E59] mb-4 line-clamp-2">{update.title}</h3>
                    <p className="text-slate-600 mb-8 line-clamp-3 leading-relaxed">{update.content}</p>
                    <div className="flex items-center gap-2 text-[#76A552] font-black group-hover:gap-4 transition-all">
                      Read Story <ArrowRight size={18} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-20 rounded-[4rem] text-center shadow-sm">
              <p className="text-2xl text-slate-400 font-medium">No updates posted yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* Impact Quick Stats */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={IMAGES.impact} alt="Impact Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#204E59]/90 mix-blend-multiply"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '1.2 Billion', label: 'Youth Globally', source: 'Source: UN' },
              { value: '88 Million', label: 'Youth Unemployed', source: '' },
              { value: '200 Million', label: 'Youth in Poverty', source: '' },
              { value: '12-25', label: 'Age Group Served', source: 'Primary Focus' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-12 rounded-[3rem] bg-white/10 backdrop-blur-xl border border-white/20 text-center group hover:bg-white/20 transition-all cursor-default"
              >
                <h3 className="text-4xl md:text-5xl font-black text-white mb-4 group-hover:text-[#E89424] transition-colors">{stat.value}</h3>
                <p className="text-xl font-bold text-white/80 mb-2">{stat.label}</p>
                {stat.source && <p className="text-sm text-white/40 uppercase tracking-widest font-bold">{stat.source}</p>}
              </motion.div>
            ))}
          </div>
          <div className="mt-20 text-center">
            <Button asChild className="bg-[#76A552] hover:bg-[#76A552]/90 text-white rounded-2xl h-20 px-16 text-xl font-black shadow-2xl">
              <Link to="/impact">Explore Full Impact Report</Link>
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;