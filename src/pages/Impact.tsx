import React from 'react';
import { motion } from 'framer-motion';
import { Target, Globe, Heart, Users } from 'lucide-react';

const IMAGES = {
  impact: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/impact-bg-c7588bde-1777912990784.webp"
};

const Impact = () => {
  const stats = [
    { value: '1.2 Billion', label: 'Youth Globally', icon: Globe, color: '#76A552', desc: 'The largest generation of young people in history, facing unprecedented challenges.' },
    { value: '88 Million', label: 'Youth Unemployed', icon: Target, color: '#204E59', desc: 'A global crisis requiring immediate focus on skills and agency development.' },
    { value: '200 Million', label: 'Youth in Poverty', icon: Heart, color: '#E89424', desc: 'Financial instability often masks the deeper need for identity-based empowerment.' },
    { value: '12-25', label: 'Age Group Served', icon: Users, color: '#76A552', desc: 'Our primary focus period for maximum life-long impact and resilience.' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <section className="relative py-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={IMAGES.impact} alt="Impact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#204E59]/95 mix-blend-multiply"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-9xl font-black mb-10 tracking-tighter"
          >
            The Need <br /><span className="text-[#76A552]">For Impact.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl text-white/80 max-w-3xl mx-auto leading-relaxed"
          >
            Bridging the gap between potential and purpose through systematic identity-based empowerment.
          </motion.p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-20 mb-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black text-[#204E59] mb-10 tracking-tight">Why We Focus on Youth?</h2>
              <div className="w-24 h-3 bg-[#E89424] mb-10 rounded-full"></div>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                The period between adolescence and young adulthood is the most critical window for character formation. It is the time when the "Nature" and "Nurture" foundations are tested against the real world.
              </p>
              <p className="text-xl text-slate-600 leading-relaxed">
                By intervening during this phase with our "Agency" focused curriculum, we help young people build the mental and emotional architecture required for lifelong success and social impact.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-16 rounded-[4rem] border border-slate-100 shadow-xl"
            >
              <h3 className="text-3xl font-black text-[#204E59] mb-8 italic">"The youth of today are the leaders of tomorrow, but only if they are empowered with the agency to lead themselves first."</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-1 bg-[#76A552] rounded-full"></div>
                <span className="text-[#204E59] font-black uppercase tracking-widest text-sm">Initiative Leadership</span>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100 flex flex-col md:flex-row gap-8 items-start hover:bg-white hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-xl shrink-0" style={{ backgroundColor: stat.color }}>
                  <stat.icon size={36} />
                </div>
                <div>
                  <h3 className="text-5xl font-black text-[#204E59] mb-4 tracking-tighter">{stat.value}</h3>
                  <h4 className="text-xl font-bold text-[#76A552] mb-6 uppercase tracking-widest">{stat.label}</h4>
                  <p className="text-lg text-slate-600 leading-relaxed">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Impact;