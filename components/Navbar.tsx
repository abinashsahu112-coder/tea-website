'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Student Journey', href: '/#journey' },
    { name: 'Courses', href: '/#courses' },
    { name: 'Why TEA', href: '/#why-tea' },
    { name: 'Mentors', href: '/#mentors' },
    { name: 'Success Stories', href: '/#testimonials' },
    { name: 'FAQ', href: '/#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/5 py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img 
            src="/logo.png" 
            alt="The Execution Academy (TEA) Logo" 
            className="h-14 w-auto object-contain hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-gray-300 hover:text-gold transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Link 
            href="/login" 
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors py-2 px-4 rounded-md border border-white/10 hover:bg-white/5"
          >
            Portal Login
          </Link>
          <Link 
            href="/apply" 
            className="text-sm font-semibold bg-gradient-to-r from-gold to-amber-500 text-black hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all py-2.5 px-5 rounded-md flex items-center gap-1.5"
          >
            Apply Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white hover:text-gold transition-colors p-1"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0A0A0A]/95 border-b border-white/5 backdrop-blur-lg w-full"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-gray-300 hover:text-gold transition-colors py-2"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-white/5 my-2"></div>
              <div className="flex flex-col gap-3">
                <Link 
                  href="/login" 
                  onClick={() => setIsOpen(false)}
                  className="text-center font-medium text-gray-300 hover:text-white py-2 px-4 rounded-md border border-white/10 hover:bg-white/5"
                >
                  Portal Login
                </Link>
                <Link 
                  href="/apply" 
                  onClick={() => setIsOpen(false)}
                  className="text-center font-semibold bg-gradient-to-r from-gold to-amber-500 text-black py-2.5 px-5 rounded-md flex items-center justify-center gap-1.5"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
