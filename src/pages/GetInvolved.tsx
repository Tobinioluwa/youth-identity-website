import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Target, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const GetInvolved = () => {
  const options = [
    {
      title: 'Volunteer',
      color: 'bg-[#76A552]',
      icon: Heart,
      desc: 'Share your skills and time to mentor the next generation. We need mentors, trainers, and administrative support.',
      benefits: ['Impact lives directly', 'Expand your network', 'Share your wisdom']
    },
    {
      title: 'Partner',
      color: 'bg-[#204E59]',
      icon: Users,
      desc: 'Collaborate with us to expand our impact across communities. Ideal for schools, NGOs, and corporations.',
      benefits: ['Curriculum integration', 'Customized workshops', 'Joint social impact']
    },
    {
      title: 'Donate',
      color: 'bg-[#E89424]',
      icon: Target,
      desc: 'Support our mission financially and change a life today. Your contribution funds research and program delivery.',
      benefits: ['Fund youth scholarships', 'Scale program reach', 'Enable research']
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
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="grid grid-cols-6 h-full">
            {[...Array(24)].map((_, i) => (
              <div key={i} className="border-r border-b border-white/20"></div>
            ))}
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-32">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-9xl font-black mb-10 tracking-tighter"
            >
              Take Action.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed"
            >
              Whether you are a donor, a mentor, or a young person ready to lead, there is a place for you here. Join the movement.
            </motion.p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-10">
            {options.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${item.color} p-16 rounded-[4rem] text-center flex flex-col items-center h-full shadow-2xl relative group overflow-hidden`}
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                
                <div className="w-24 h-24 rounded-3xl bg-white/20 flex items-center justify-center mb-12 shadow-xl group-hover:scale-110 transition-transform">
                  <item.icon size={48} />
                </div>
                <div className="flex-1">
                  <h3 className="text-4xl font-black mb-8">{item.title}</h3>
                  <p className="text-white/80 text-xl mb-12 leading-relaxed">{item.desc}</p>
                  <ul className="space-y-4 mb-12">
                    {item.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-center justify-center gap-3 text-white/90 font-bold">
                        <div className="w-2 h-2 rounded-full bg-white/40"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button asChild className="w-full bg-white text-slate-900 hover:bg-slate-100 font-black h-20 rounded-2xl text-xl shadow-xl transition-all hover:-translate-y-2">
                  <Link to="/contact">Apply Now</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-5xl font-black text-[#204E59] mb-12">Not sure where to start?</h2>
          <p className="text-2xl text-slate-600 max-w-2xl mx-auto mb-16">Download our involvement guide or schedule a brief introductory call with our team.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" variant="outline" className="h-20 px-12 rounded-2xl border-2 border-[#204E59] text-[#204E59] text-xl font-black">
              Download Guide
            </Button>
            <Button asChild size="lg" className="h-20 px-12 rounded-2xl bg-[#204E59] text-white text-xl font-black">
              <Link to="/contact">Schedule a Call</Link>
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default GetInvolved;