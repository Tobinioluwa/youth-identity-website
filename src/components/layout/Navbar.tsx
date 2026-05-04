import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Who We Are', path: '/who-we-are' },
    { name: 'Framework', path: '/framework' },
    { name: 'Programs', path: '/programs' },
    { name: 'Impact', path: '/impact' },
    { name: 'Contact', path: '/contact' },
  ];

  const isAdminPage = pathname.startsWith('/admin');

  if (isAdminPage) return null;

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      isScrolled 
        ? "bg-white/80 backdrop-blur-xl border-b border-gray-100 py-3 shadow-sm" 
        : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link 
          to="/"
          className="flex items-center group"
        >
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/78945f35-5d84-451e-a6ab-d03eb2edbe61/1777915762386_Website_header__1_.png" 
            alt="The Nature-Nurture Initiative" 
            className="h-12 md:h-16 w-auto object-contain group-hover:scale-105 transition-transform"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-black uppercase tracking-widest transition-all relative group overflow-hidden",
                pathname === link.path ? "text-[#76A552]" : "text-[#204E59]/70 hover:text-[#204E59]"
              )}
            >
              {link.name}
              <span className={cn(
                "absolute bottom-0 left-0 w-full h-0.5 bg-[#76A552] transition-transform duration-300",
                pathname === link.path ? "translate-x-0" : "-translate-x-full group-hover:translate-x-0"
              )}></span>
            </Link>
          ))}
          <Button 
            asChild
            variant="default" 
            className="bg-[#204E59] hover:bg-[#204E59]/90 text-white rounded-xl px-8 font-black shadow-lg hover:shadow-[#204E59]/20"
          >
            <Link to="/get-involved">Get Involved</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-3 rounded-xl bg-white shadow-md text-[#204E59]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-2xl py-10 px-6 flex flex-col gap-6 animate-in slide-in-from-top duration-500">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "text-left text-2xl font-black uppercase tracking-tight py-2",
                pathname === link.path ? "text-[#76A552]" : "text-[#204E59]"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Button 
            asChild
            variant="default" 
            className="bg-[#204E59] hover:bg-[#204E59]/90 text-white rounded-2xl mt-4 w-full h-16 text-xl font-black shadow-xl"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Link to="/get-involved">Get Involved</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;