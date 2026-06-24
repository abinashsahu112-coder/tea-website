'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const whatsappUrl = "https://wa.me/919876543210?text=Hi! I am interested in joining The Execution Academy (TEA). Please share details.";

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#00E5A8] hover:bg-[#00E5A8]/90 text-black rounded-full shadow-[0_0_20px_rgba(0,229,168,0.4)] hover:shadow-[0_0_30px_rgba(0,229,168,0.6)] hover:scale-110 active:scale-95 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-black stroke-black group-hover:rotate-12 transition-transform duration-300" />
      <span className="absolute right-16 bg-[#111827] text-white text-xs font-semibold py-1.5 px-3 rounded-md border border-white/5 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-translate-x-2 transition-all duration-300">
        Chat with a Mentor
      </span>
    </a>
  );
}