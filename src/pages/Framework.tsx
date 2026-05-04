import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Heart, Target } from 'lucide-react';

const IMAGES = {
  nature: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/nature-pillar-4e1cfaf9-1777912989659.webp",
  nurture: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/nurture-pillar-e7bc098d-1777912989518.webp",
  agency: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/agency-pillar-227e50a9-1777912988433.webp"
};

const Framework = () => {
  const pillars = [
    {
      id: 'nature',
      title: 'Nature',
      tagline: 'The Blueprint',
      desc: 'Understanding your biological hardwiring, temperament, and inherent strengths.',
      content: 'We explore the unique biological and psychological traits that make each individual distinct. By understanding "Nature," young people learn to work with their natural inclinations rather than against them.',
      img: IMAGES.nature,
      color: '#76A552',
      icon: Globe
    },
    {
      id: 'nurture',
      title: 'Nurture',
      tagline: 'The Environment',
      desc: 'Navigating the impact of family, culture, society, and education.',
      content: 'Our environment shapes us deeply. We help youth analyze the external forces—from family dynamics to social media—that have influenced their development, empowering them to filter these influences intentionally.',
      img: IMAGES.nurture,
      color: '#204E59',
      icon: Heart
    },
    {
      id: 'agency',
      title: 'Agency',
      tagline: 'The Architecture',
      desc: 'Mastering the intentional "Power of Choice" and leadership.',
      content: 'Agency is the ultimate goal. Once you understand who you are (Nature) and how you were formed (Nurture), you can begin to make conscious choices (Agency) to build the life and impact you desire.',
      img: IMAGES.agency,
      color: '#E89424',
      icon: Target
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-32">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-black mb-10 text-[#204E59] tracking-tighter"
            >
              Our Framework
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
            >
              Our methodology is built on three foundational pillars that guide young individuals toward purposeful leadership.
            </motion.p>
          </div>

          <div className="space-y-32">
            {pillars.map((pillar, index) => (
              <motion.div 
                key={pillar.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`order-2 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white shadow-sm border border-slate-100 text-[#204E59] font-black text-sm mb-8 uppercase tracking-widest">
                    <pillar.icon size={18} style={{ color: pillar.color }} />
                    {pillar.tagline}
                  </div>
                  <h2 className="text-6xl font-black mb-10 text-[#204E59]" style={{ color: index % 2 === 1 ? '#204E59' : pillar.color }}>{pillar.title}</h2>
                  <p className="text-3xl font-bold text-slate-800 mb-8 leading-tight">{pillar.desc}</p>
                  <p className="text-xl text-slate-600 leading-relaxed mb-10">{pillar.content}</p>
                  <div className="h-2 w-32 rounded-full" style={{ backgroundColor: pillar.color }}></div>
                </div>
                <div className={`order-1 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/3]">
                    <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/10"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Framework;