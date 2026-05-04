import React from 'react';
import { motion } from 'framer-motion';

const IMAGES = {
  whoWeAre: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/who-we-are-mentor-fb5b502e-1777912988189.webp",
  nature: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/nature-pillar-4e1cfaf9-1777912989659.webp",
  agency: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/agency-pillar-227e50a9-1777912988433.webp"
};

const WhoWeAre = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-[4rem] overflow-hidden shadow-2xl z-10">
                <img src={IMAGES.whoWeAre} alt="Mentorship" className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#76A552]/10 rounded-full -z-0"></div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#E89424]/10 rounded-full -z-0"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h1 className="text-6xl md:text-8xl font-black mb-12 text-[#204E59] tracking-tighter">Who We Are</h1>
              <div className="w-32 h-3 bg-[#76A552] mb-12 rounded-full"></div>
              <p className="text-2xl text-[#204E59]/80 leading-relaxed mb-10">
                The Nature-Nurture Initiative empowers adolescents and young adults to take ownership of their futures. 
              </p>
              <p className="text-xl text-slate-600 leading-relaxed mb-12">
                Through a curriculum rooted in identity, self-awareness and personal development, we provide the essential knowledge and life skills needed to transition from being shaped by society to actively thriving within it.
              </p>
              <div className="bg-[#204E59]/5 border-l-8 border-[#E89424] p-12 rounded-r-[3rem]">
                <p className="text-3xl font-bold text-[#204E59] italic leading-tight">
                  "When you understand the forces that shape you, you gain the power to shape your own future."
                </p>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Identity Pillar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative rounded-[4rem] overflow-hidden bg-white border border-slate-100 shadow-xl p-16"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#76A552]/5 rounded-full blur-3xl -mr-32 -mt-32 transition-all group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="inline-block px-5 py-2 rounded-full bg-[#76A552]/10 text-[#76A552] font-black text-sm mb-8 uppercase tracking-widest">Foundation</div>
                <h2 className="text-5xl font-black text-[#204E59] mb-8">Identity</h2>
                <p className="text-2xl text-slate-600 leading-relaxed">
                  Rooting young leaders in self-awareness, emotional intelligence and cultural identity. We help them discover who they are before the world tells them who to be.
                </p>
              </div>
            </motion.div>

            {/* Agency Pillar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group relative rounded-[4rem] overflow-hidden bg-[#204E59] shadow-xl p-16 text-white"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#E89424]/10 rounded-full blur-3xl -mr-32 -mt-32 transition-all group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="inline-block px-5 py-2 rounded-full bg-[#E89424]/20 text-[#E89424] font-black text-sm mb-8 uppercase tracking-widest">Execution</div>
                <h2 className="text-5xl font-black mb-8">Agency</h2>
                <p className="text-2xl text-white/80 leading-relaxed">
                  Identity is knowing who you are; Agency is deciding what you'll do. We provide the leadership and life skills for young people to start being the architects of their own future.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default WhoWeAre;