import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, GraduationCap, Building2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Programs = () => {
  const programList = [
    {
      title: 'School Partnerships',
      desc: 'Integrating Nature-Nurture curricula into secondary school environments to foster early self-awareness.',
      icon: GraduationCap,
      color: '#76A552',
      status: 'In Development'
    },
    {
      title: 'Community Workshops',
      desc: 'Local engagement programs designed for community centers and youth organizations.',
      icon: Users,
      color: '#204E59',
      status: 'Piloting'
    },
    {
      title: 'Corporate Youth Engagement',
      desc: 'Specialized programs for young professionals entering the workforce to build agency and resilience.',
      icon: Building2,
      color: '#E89424',
      status: 'Coming Soon'
    },
    {
      title: 'Identity Mentorship',
      desc: 'One-on-one and group mentorship sessions focused on personal identity and life planning.',
      icon: BookOpen,
      color: '#76A552',
      status: 'Active'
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
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-24 h-24 bg-[#204E59]/5 rounded-3xl flex items-center justify-center text-[#204E59] mx-auto mb-12"
            >
              <Users size={48} />
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-black mb-10 text-[#204E59] tracking-tighter">Our Programs</h1>
            <p className="text-2xl text-slate-600 leading-relaxed">
              Tailored learning experiences designed to meet young people where they are—in schools, communities, and at the start of their professional journeys.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 mb-32">
            {programList.map((program, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-12 rounded-[3.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-10">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: program.color }}>
                    <program.icon size={32} />
                  </div>
                  <span className="px-5 py-2 rounded-full bg-white text-xs font-black uppercase tracking-widest text-slate-400 border border-slate-100">
                    {program.status}
                  </span>
                </div>
                <h3 className="text-3xl font-black text-[#204E59] mb-6">{program.title}</h3>
                <p className="text-xl text-slate-600 leading-relaxed mb-10">
                  {program.desc}
                </p>
                <Button variant="link" className="p-0 h-auto text-lg font-black text-[#204E59] gap-2 group-hover:gap-4 transition-all">
                  Learn More <ArrowRight size={20} />
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#204E59] rounded-[4rem] p-16 md:p-24 text-white text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#76A552]/20 rounded-full blur-3xl -mr-48 -mt-48"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-10">Interested in a program for your organization?</h2>
              <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-14 leading-relaxed">
                We are constantly expanding our reach and looking for new partners to help us empower the next generation.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button asChild size="lg" className="bg-[#76A552] hover:bg-[#76A552]/90 text-white h-20 px-12 rounded-2xl text-xl font-black">
                  <Link to="/contact">Partner With Us</Link>
                </Button>
                <Button variant="outline" size="lg" className="border-2 border-white/30 text-white hover:bg-white/10 h-20 px-12 rounded-2xl text-xl font-black">
                  Request a Presentation
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Programs;