'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock, Mail, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Please fill in all fields');
      return;
    }
    
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (response.ok) {
        if (result.user.role === 'ADMIN') {
          router.push('/dashboard/admin');
        } else {
          router.push('/dashboard/student');
        }
      } else {
        setErrorMessage(result.error || 'Invalid credentials');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('A network error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] flex items-center justify-center py-16 px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-radial-gradient pulse-glow-gold rounded-full pointer-events-none -z-10" />

      <div className="max-w-md w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors mb-8 text-sm font-medium">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="glass-card p-8 rounded-2xl border-white/5 space-y-6">
          <div className="text-center">
            <img 
              src="/logo.png" 
              alt="The Execution Academy (TEA) Logo" 
              className="h-20 w-auto object-contain mx-auto mb-4"
            />
            <h1 className="font-luxury font-bold text-2xl text-white">
              Academy Portal Login
            </h1>
            <p className="text-gray-400 text-xs mt-1">
              Access your student records, recordings, or admin dashboard.
            </p>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-md py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-md py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-gold to-amber-500 text-black font-semibold py-3.5 rounded-md hover:scale-102 hover:shadow-[0_0_15px_rgba(212,175,55,0.25)] transition-all uppercase tracking-wider text-xs"
            >
              {isSubmitting ? 'Verifying...' : 'Sign In'}
            </button>
          </form>

          <div className="border-t border-white/5 pt-4 text-center">
            <span className="text-[10px] text-gray-500 font-semibold uppercase block mb-2">Demo Credentials</span>
            <div className="text-[10px] text-gray-400 space-y-1">
              <div>Admin: <span className="text-white font-mono">admin@theexecutionacademy.com</span> / <span className="text-white font-mono">adminpassword123</span></div>
              <div>Student: <span className="text-white font-mono">(Registered Email)</span> / <span className="text-white font-mono">studentpassword123</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
