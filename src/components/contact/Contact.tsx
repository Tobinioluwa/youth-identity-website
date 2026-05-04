import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Send, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent successfully! We'll get back to you soon.");
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#204E59]/5 skew-x-12 translate-x-32 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black mb-10 text-[#204E59]">Get In Touch</h2>
              <p className="text-2xl text-slate-600 mb-16 max-w-lg leading-relaxed">
                Have questions or want to partner with us? Reach out and our team will get back to you as soon as possible.
              </p>
              
              <div className="space-y-12">
                <div className="flex items-start gap-8 group">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-white shadow-xl flex items-center justify-center text-[#204E59] shrink-0 group-hover:bg-[#204E59] group-hover:text-white transition-all duration-300">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black mb-3 text-[#204E59]">Our Office</h4>
                    <p className="text-xl text-slate-600 leading-relaxed">
                      2nd Floor Wing B, Plot 114 <br />
                      FEMA Building beside Four Square Church,<br />
                      Yakubu Gowon Crescent, Asokoro
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-8 group">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-white shadow-xl flex items-center justify-center text-[#76A552] shrink-0 group-hover:bg-[#76A552] group-hover:text-white transition-all duration-300">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black mb-3 text-[#204E59]">Email Us</h4>
                    <p className="text-xl text-slate-600">hello@naturenurtureinitiative.org</p>
                  </div>
                </div>

                <div className="flex items-start gap-8 group">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-white shadow-xl flex items-center justify-center text-[#E89424] shrink-0 group-hover:bg-[#E89424] group-hover:text-white transition-all duration-300">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black mb-3 text-[#204E59]">Call Us</h4>
                    <p className="text-xl text-slate-600">+234 (0) 800 NATURE</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-gray-100 rounded-[3.5rem] p-10 md:p-16 shadow-[0_20px_80px_rgba(32,78,89,0.1)]"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-[#204E59] font-black uppercase tracking-widest text-sm ml-1">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="h-16 rounded-2xl border-gray-100 bg-slate-50/50 focus:bg-white focus:border-[#204E59] transition-all px-6 text-lg" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-[#204E59] font-black uppercase tracking-widest text-sm ml-1">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required className="h-16 rounded-2xl border-gray-100 bg-slate-50/50 focus:bg-white focus:border-[#204E59] transition-all px-6 text-lg" />
                </div>
              </div>
              
              <div className="space-y-3">
                <Label htmlFor="subject" className="text-[#204E59] font-black uppercase tracking-widest text-sm ml-1">Subject</Label>
                <Input id="subject" placeholder="How can we help?" className="h-16 rounded-2xl border-gray-100 bg-slate-50/50 focus:bg-white focus:border-[#204E59] transition-all px-6 text-lg" />
              </div>

              <div className="space-y-3">
                <Label htmlFor="message" className="text-[#204E59] font-black uppercase tracking-widest text-sm ml-1">Message</Label>
                <Textarea id="message" placeholder="Tell us more about your inquiry..." required className="min-h-[180px] rounded-[2rem] border-gray-100 bg-slate-50/50 focus:bg-white focus:border-[#204E59] transition-all px-6 py-4 text-lg resize-none" />
              </div>

              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-16 bg-[#204E59] hover:bg-[#204E59]/90 text-white rounded-2xl text-xl font-black shadow-2xl transition-all hover:-translate-y-1 active:scale-95"
              >
                {loading ? "Sending..." : (
                  <>
                    Send Message
                    <Send className="ml-3 w-6 h-6" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;