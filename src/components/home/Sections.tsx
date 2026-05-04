import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Globe, Heart, Users, Target, ArrowRight } from 'lucide-react';

const IMAGES = {
  hero: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/hero-youth-nature-9dfbce91-1777912989612.webp",
  whoWeAre: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/who-we-are-mentor-fb5b502e-1777912988189.webp",
  nature: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/nature-pillar-4e1cfaf9-1777912989659.webp",
  nurture: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/nurture-pillar-e7bc098d-1777912989518.webp",
  agency: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/agency-pillar-227e50a9-1777912988433.webp",
  impact: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/33383c0b-cecb-429b-ae6d-6484d1cd417d/impact-bg-c7588bde-1777912990784.webp"
};

export const Hero = () => (
  <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src={IMAGES.hero} alt="Youth in Nature" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
    </div>
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#76A552]/10 text-[#76A552] text-sm font-bold mb-6">
            Empowering the Next Generation
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1] text-[#204E59]">
            Rooted in <span className="text-[#76A552]">Identity.</span> <br />
            Defined by <span className="text-[#E89424]">Agency.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 mb-10 max-w-2xl leading-relaxed">
            A youth-focused initiative empowering this generation of adolescents and young adults to lead through self-awareness and character development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-[#204E59] hover:bg-[#204E59]/90 text-white rounded-xl h-16 px-10 text-lg font-bold shadow-xl transition-all hover:-translate-y-1" onClick={() => document.getElementById('who-we-are')?.scrollIntoView({ behavior: 'smooth' })}>
              Our Journey
            </Button>
            <Button size="lg" variant="outline" className="bg-white/50 backdrop-blur-sm border-2 border-[#204E59] text-[#204E59] hover:bg-[#204E59] hover:text-white rounded-xl h-16 px-10 text-lg font-bold transition-all hover:-translate-y-1" onClick={() => document.getElementById('get-involved')?.scrollIntoView({ behavior: 'smooth' })}>
              Join the Movement
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export const WhoWeAre = () => (
  <section id="who-we-are" className="py-32 bg-white relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
            <img src={IMAGES.whoWeAre} alt="Mentorship" className="w-full h-auto" />
          </div>
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#E89424] rounded-full -z-10 animate-pulse"></div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-8 text-[#204E59]">Who We Are</h2>
          <div className="w-24 h-2 bg-[#76A552] mb-10 rounded-full"></div>
          <p className="text-xl md:text-2xl text-[#204E59]/80 leading-relaxed mb-8">
            The Nature-Nurture Initiative empowers adolescents and young adults to take ownership of their futures. Through a curriculum rooted in identity, self-awareness and personal development, we provide the essential knowledge and life skills needed to transition from being shaped by society to actively thriving within it.
          </p>
          <div className="bg-[#204E59]/5 border-l-8 border-[#E89424] p-8 rounded-r-3xl">
            <p className="text-2xl md:text-3xl font-bold text-[#204E59] italic leading-tight">
              "When you understand the forces that shape you, you gain the power to shape your own future."
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export const OurFramework = () => (
  <section id="framework" className="py-32 bg-slate-50 relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black mb-8 text-[#204E59]"
        >
          Our Framework
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-xl max-w-2xl mx-auto leading-relaxed"
        >
          Our methodology is built on three foundational pillars that guide young individuals toward purposeful leadership.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {[
          {
            title: 'Nature',
            desc: 'Understanding your biological hardwiring and temperament.',
            img: IMAGES.nature,
            color: 'bg-[#76A552]',
            icon: Globe
          },
          {
            title: 'Nurture',
            desc: 'Navigating the impact of family, culture and society.',
            img: IMAGES.nurture,
            color: 'bg-[#204E59]',
            icon: Heart
          },
          {
            title: 'Agency',
            desc: 'Mastering the intentional "Power of Choice."',
            img: IMAGES.agency,
            color: 'bg-[#E89424]',
            icon: Target
          }
        ].map((pillar, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <Card className="h-full border-0 shadow-2xl overflow-hidden rounded-[2.5rem] group hover:-translate-y-4 transition-all duration-500">
              <div className="h-72 relative overflow-hidden">
                <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                <div className={`absolute top-6 left-6 p-4 rounded-2xl ${pillar.color} text-white shadow-xl`}>
                  <pillar.icon size={28} />
                </div>
              </div>
              <CardContent className="p-10">
                <h3 className="text-3xl font-black text-[#204E59] mb-4">{pillar.title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{pillar.desc}</p>
                <div className="mt-8 flex items-center gap-2 text-[#204E59] font-bold group-hover:translate-x-2 transition-transform cursor-pointer">
                  Explore {pillar.title} <ArrowRight size={18} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const VisionMission = () => (
  <section className="py-32 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-12 rounded-[3rem] bg-[#76A552]/5 border-2 border-[#76A552]/10 relative overflow-hidden group"
        >
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#76A552]/10 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
          <div className="w-20 h-20 rounded-2xl bg-[#76A552] flex items-center justify-center text-white mb-8 shadow-xl">
            <Globe size={40} />
          </div>
          <h2 className="text-4xl font-black mb-6 text-[#204E59]">Our Vision</h2>
          <p className="text-2xl text-slate-700 leading-relaxed font-medium">
            To foster a generation not defined by their circumstances but by their choices — leading lives marked by excellence, emotional stability and social impact.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="p-12 rounded-[3rem] bg-[#E89424]/5 border-2 border-[#E89424]/10 relative overflow-hidden group"
        >
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#E89424]/10 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
          <div className="w-20 h-20 rounded-2xl bg-[#E89424] flex items-center justify-center text-white mb-8 shadow-xl">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-4xl font-black mb-6 text-[#204E59]">Our Mission</h2>
          <p className="text-2xl text-slate-700 leading-relaxed font-medium">
            To empower the next generation with the emotional intelligence and personal responsibility they need to succeed. We build lasting resilience for a confident journey into adulthood.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export const TwoPillars = () => (
  <section className="py-0 overflow-hidden bg-white">
    <div className="flex flex-col lg:flex-row min-h-[80vh]">
      <div className="lg:w-1/2 relative flex items-center justify-center bg-white p-12 lg:p-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none">
          <img src={IMAGES.nature} className="w-full h-full object-cover grayscale" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#76A552]/10 text-[#76A552] font-black text-sm mb-6">FOUNDATION</div>
          <h2 className="text-5xl md:text-7xl mb-8 font-black text-[#204E59]">Identity</h2>
          <p className="text-2xl text-[#204E59]/80 leading-relaxed mb-10">
            Rooting young leaders in self-awareness, emotional intelligence and cultural identity. We help them discover who they are before the world tells them who to be.
          </p>
          <div className="h-2 w-32 bg-[#76A552] rounded-full"></div>
        </div>
      </div>
      
      <div className="lg:w-1/2 relative flex items-center justify-center bg-[#204E59] p-12 lg:p-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={IMAGES.agency} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-[#204E59]/60"></div>
        <div className="relative z-10 max-w-xl text-white">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#E89424]/20 text-[#E89424] font-black text-sm mb-6">EXECUTION</div>
          <h2 className="text-5xl md:text-7xl mb-8 font-black text-white">Agency</h2>
          <p className="text-2xl text-white/90 leading-relaxed mb-10">
            Identity is knowing who you are; Agency is deciding what you'll do. We provide the leadership and life skills for young people to start being the architects of their own future.
          </p>
          <div className="h-2 w-32 bg-[#E89424] rounded-full"></div>
        </div>
      </div>
    </div>
  </section>
);

export const ImpactStats = () => (
  <section id="impact" className="py-32 relative overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src={IMAGES.impact} alt="Impact Background" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[#204E59]/90 mix-blend-multiply"></div>
    </div>
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">The Global Need</h2>
        <p className="text-[#76A552] font-black text-xl uppercase tracking-[0.3em]">Bridging the Gap</p>
      </div>
      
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
    </div>
  </section>
);

export const Programs = () => (
  <section id="programs" className="py-32 bg-white relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Users className="mx-auto text-[#204E59] mb-8" size={64} />
        <h2 className="text-4xl md:text-6xl font-black mb-8 text-[#204E59]">Programs</h2>
        <p className="text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Our specialized curricula for schools, communities, and corporate youth engagements are coming soon. Join our mailing list for updates.
        </p>
        <div className="mt-12 flex justify-center">
          <div className="p-1 bg-[#204E59]/5 rounded-2xl flex gap-2 max-w-lg w-full">
            <input type="email" placeholder="Enter your email" className="bg-transparent px-6 py-4 flex-1 outline-none font-medium" />
            <Button className="bg-[#204E59] hover:bg-[#204E59]/90 text-white rounded-xl px-8">Notify Me</Button>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export const GetInvolved = () => (
  <section id="get-involved" className="py-32 bg-slate-900 text-white relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10">
      <div className="grid grid-cols-6 h-full">
        {[...Array(24)].map((_, i) => (
          <div key={i} className="border-r border-b border-white/20"></div>
        ))}
      </div>
    </div>
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-6xl font-black mb-8">Take Action</h2>
        <p className="text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
          Whether you are a donor, a mentor, or a young person ready to lead, there is a place for you here.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: 'Volunteer', color: 'bg-[#76A552]', icon: Heart, desc: 'Share your skills and time to mentor the next generation.' },
          { title: 'Partner', color: 'bg-[#204E59]', icon: Users, desc: 'Collaborate with us to expand our impact across communities.' },
          { title: 'Donate', color: 'bg-[#E89424]', icon: Target, desc: 'Support our mission financially and change a life today.' }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className={`${item.color} p-12 rounded-[3rem] text-center flex flex-col items-center justify-between h-full shadow-2xl`}
          >
            <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mb-8">
              <item.icon size={40} />
            </div>
            <div>
              <h3 className="text-3xl font-black mb-4">{item.title}</h3>
              <p className="text-white/80 text-lg mb-10 leading-relaxed">{item.desc}</p>
            </div>
            <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 font-black h-16 rounded-2xl text-lg">
              Apply Now
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);