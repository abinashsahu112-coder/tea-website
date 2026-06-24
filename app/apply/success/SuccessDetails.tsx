'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, MessageSquare, ArrowLeft } from 'lucide-react';

export default function SuccessDetails() {
  const searchParams = useSearchParams();
  const applicationId = searchParams.get('id') || 'APP-MOCK-ID';

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] flex items-center justify-center py-16 px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-radial-gradient pulse-glow-gold rounded-full pointer-events-none -z-10" />

      <div className="glass-card max-w-xl w-full p-8 md:p-12 rounded-2xl border-emerald/20 text-center space-y-6">
        <div className="w-16 h-16 bg-emerald/10 border border-emerald/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-emerald" />
        </div>

        <h1 className="font-luxury font-bold text-2xl md:text-3xl text-white">
          Application Submitted!
        </h1>
        
        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
          Your admission form has been registered successfully. Our academic panel will review your credentials and contact you within 24 hours.
        </p>

        <div className="bg-white/5 border border-white/10 p-4 rounded-lg inline-block">
          <div className="text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">
            Application ID
          </div>
          <div className="font-mono text-gold font-bold text-lg">
            {applicationId}
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 space-y-4">
          <p className="text-xs text-gray-400">
            Secure your seat immediately by paying the registration fee online.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/register"
              className="bg-[#00E5A8] hover:bg-[#00E5A8]/90 text-black font-semibold py-3 px-6 rounded-md shadow-lg shadow-emerald/10 hover:shadow-emerald/20 hover:scale-102 transition-all flex items-center justify-center gap-1.5 text-sm uppercase tracking-wider"
            >
              Pay Registration Fee
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/919876543210?text=Hi! I have submitted my application. ID: "
              target="_blank"
              rel="noreferrer"
              className="bg-white/5 hover:bg-white/10 text-white font-medium py-3 px-6 rounded-md border border-white/10 hover:border-gold/30 transition-all flex items-center justify-center gap-1.5 text-sm"
            >
              <MessageSquare className="w-4 h-4 text-emerald" />
              WhatsApp Admin
            </a>
          </div>
        </div>

        <div className="pt-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
