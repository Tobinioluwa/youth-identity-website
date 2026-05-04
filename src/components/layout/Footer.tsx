import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Youtube, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const { pathname } = useLocation();
  const isAdminPage = pathname.startsWith('/admin');

  if (isAdminPage) return null;

  return (
    <footer className="bg-[#204E59] text-white pt-32 pb-16 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mb-48 -mr-48"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#76A552]/10 rounded-full blur-3xl -mt-32 -ml-32"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-4 mb-10 group">
              <div className="bg-white rounded-2xl flex items-center justify-center p-3 shadow-xl group-hover:scale-110 transition-transform">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/attachments/78945f35-5d84-451e-a6ab-d03eb2edbe61/1777915762384_Official_logo.png" 
                  alt="Logo" 
                  className="w-16 h-16 object-contain"
                />
              </div>
              <span className="text-3xl font-black tracking-tighter">
                The Nature<span className="text-[#76A552]">-</span>Nurture Initiative
              </span>
            </Link>
            <p className="text-3xl font-bold text-white/90 mb-12 max-w-lg leading-tight italic">
              "Rooted in Identity. <br />Defined by Agency."
            </p>
            <div className="flex gap-6">
              {[
                { icon: Youtube, url: "https://www.youtube.com/@TheNatureNurtureInitiative" },
                { icon: Linkedin, url: "https://www.linkedin.com/company/the-nature-nurture-initiative" },
                { icon: Instagram, url: "https://www.instagram.com/the_nature_nurture_initiative/" }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#76A552] hover:border-[#76A552] transition-all duration-300 group"
                >
                  <social.icon size={24} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <h4 className="text-xl font-black mb-8 uppercase tracking-widest text-[#76A552]">Navigation</h4>
            <ul className="space-y-6">
              {[
                { name: 'Home', path: '/' },
                { name: 'Who We Are', path: '/who-we-are' },
                { name: 'Our Framework', path: '/framework' },
                { name: 'Impact', path: '/impact' }
              ].map((link, i) => (
                <li key={i}>
                  <Link 
                    to={link.path} 
                    className="text-xl text-white/60 hover:text-white flex items-center gap-2 group transition-colors"
                  >
                    {link.name} <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xl font-black mb-8 uppercase tracking-widest text-[#E89424]">Impact</h4>
            <ul className="space-y-6">
              {[
                { name: 'Programs', path: '/programs' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'Get Involved', path: '/get-involved' }
              ].map((link, i) => (
                <li key={i}>
                  <Link 
                    to={link.path} 
                    className="text-xl text-white/60 hover:text-white flex items-center gap-2 group transition-colors"
                  >
                    {link.name} <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  to="/admin/login" 
                  className="text-sm text-white/30 hover:text-white/60 transition-colors"
                >
                  Admin Access
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:grid md:grid-cols-3 items-center gap-8 text-lg font-medium text-white/40">
          <div className="text-center md:text-left">
            &copy; {new Date().getFullYear()} The Nature-Nurture Initiative.
          </div>
          <div className="flex justify-center gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
          <div className="text-center md:text-right text-sm">
            Designed for Excellence.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;