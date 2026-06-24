import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Branding */}
        <div>
          <div className="mb-4">
            <img 
              src="/logo.png" 
              alt="The Execution Academy (TEA) Logo" 
              className="h-16 w-auto object-contain"
            />
          </div>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            Empowering graduates of all backgrounds to transition into high-paying, job-ready software engineering roles. Practical training, real-world execution.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-gold hover:bg-white/10 transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-gold hover:bg-white/10 transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-gold hover:bg-white/10 transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-gold hover:bg-white/10 transition-all">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-luxury font-semibold text-white tracking-wider text-sm mb-4">ACADEMY</h3>
          <ul className="space-y-3">
            <li>
              <Link href="/#journey" className="text-gray-400 hover:text-white transition-colors text-sm">
                Student Journey
              </Link>
            </li>
            <li>
              <Link href="/#courses" className="text-gray-400 hover:text-white transition-colors text-sm">
                Courses & Tracks
              </Link>
            </li>
            <li>
              <Link href="/#why-tea" className="text-gray-400 hover:text-white transition-colors text-sm">
                Why Choose Us
              </Link>
            </li>
            <li>
              <Link href="/#mentors" className="text-gray-400 hover:text-white transition-colors text-sm">
                Our Mentors
              </Link>
            </li>
            <li>
              <Link href="/#testimonials" className="text-gray-400 hover:text-white transition-colors text-sm">
                Success Stories
              </Link>
            </li>
          </ul>
        </div>

        {/* Links 2 */}
        <div>
          <h3 className="font-luxury font-semibold text-white tracking-wider text-sm mb-4">PROGRAMS</h3>
          <ul className="space-y-3">
            <li>
              <Link href="/apply" className="text-gray-400 hover:text-white transition-colors text-sm">
                Apply for Admission
              </Link>
            </li>
            <li>
              <Link href="/register" className="text-gray-400 hover:text-white transition-colors text-sm">
                Online Registration
              </Link>
            </li>
            <li>
              <Link href="/login" className="text-gray-400 hover:text-white transition-colors text-sm">
                Student Login Portal
              </Link>
            </li>
            <li>
              <Link href="/dashboard/admin" className="text-gray-400 hover:text-white transition-colors text-sm">
                Admin Panel
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-luxury font-semibold text-white tracking-wider text-sm mb-4">CONTACT US</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span className="text-gray-400 text-sm leading-relaxed">
                The Execution Academy (TEA), Bhubaneswar, Odisha, 751024
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span className="text-gray-400 text-sm">+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <span className="text-gray-400 text-sm">admissions@theexecutionacademy.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
        <p className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} The Execution Academy (TEA). All rights reserved.
        </p>
        <div className="flex gap-6 text-xs text-gray-500">
          <a href="#" className="hover:text-gray-300">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300">Terms of Service</a>
          <a href="#" className="hover:text-gray-300">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
}
