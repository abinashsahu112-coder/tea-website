'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Send, User, BookOpen, GraduationCap, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function ApplyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultCourse = searchParams.get('course') === 'QAAutomation' ? 'QA_AUTOMATION' : 'FULL_STACK';

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    gender: 'MALE',
    dob: '',
    mobile: '',
    whatsapp: '',
    email: '',
    address: '',
    city: '',
    state: '',
    qualification: 'BTECH',
    collegeName: '',
    graduationYear: '',
    percentage: '',
    careerGap: 'NO',
    currentStatus: 'STUDENT',
    preferredCourse: defaultCourse,
    whyJoin: ''
  });

  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load draft on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('tea_admission_draft');
    if (savedDraft) {
      try {
        setFormData(JSON.parse(savedDraft));
        setMessage('Draft loaded successfully!');
        setTimeout(() => setMessage(''), 3000);
      } catch (e) {
        console.error('Failed to parse draft', e);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const saveDraft = () => {
    localStorage.setItem('tea_admission_draft', JSON.stringify(formData));
    setMessage('Application draft saved successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(prev => prev + 1);
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      if (response.ok) {
        localStorage.removeItem('tea_admission_draft');
        router.push(`/apply/success?id=${result.id}`);
      } else {
        setMessage(result.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setMessage('Network error. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] py-16 px-6">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-radial-gradient pulse-glow-gold rounded-full pointer-events-none -z-10" />

      <div className="max-w-3xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors mb-8 text-sm font-medium">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="text-center mb-10">
          <h1 className="font-luxury font-bold text-3xl md:text-5xl text-white mb-3">
            Admission Application
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto">
            Take the first step toward launching your software career. Fill in the details to apply.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-between items-center mb-10 max-w-md mx-auto">
          {[
            { id: 1, label: 'Personal', icon: User },
            { id: 2, label: 'Academic', icon: GraduationCap },
            { id: 3, label: 'Course', icon: BookOpen }
          ].map((s) => {
            const Icon = s.icon;
            const isCompleted = step > s.id;
            const isActive = step === s.id;
            return (
              <div key={s.id} className="flex flex-col items-center flex-1 relative">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all z-10 ${
                  isCompleted ? 'bg-emerald border-emerald text-black' :
                  isActive ? 'border-gold text-gold bg-[#111827]' :
                  'border-white/10 text-gray-500 bg-[#0A0A0A]'
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                </div>
                <span className={`text-[10px] uppercase font-bold tracking-wider mt-2 ${
                  isActive || isCompleted ? 'text-white' : 'text-gray-500'
                }`}>{s.label}</span>
                {s.id < 3 && (
                  <div className={`absolute top-5 left-1/2 w-full h-[1px] -z-0 ${
                    isCompleted ? 'bg-emerald' : 'bg-white/10'
                  }`} />
                )}
              </div>
            );
          })}
        </div>

        {message && (
          <div className={`p-4 rounded-md border text-center mb-6 text-sm ${
            message.includes('saved') || message.includes('loaded')
              ? 'bg-emerald/10 border-emerald/20 text-emerald'
              : 'bg-red-500/10 border-red-500/20 text-red-400'
          }`}>
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-2xl border-white/5 space-y-6">
          
          {/* STEP 1: PERSONAL DETAILS */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="font-luxury font-bold text-lg text-white border-b border-white/5 pb-2 mb-4">
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    name="dob"
                    required
                    value={formData.dob}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobile"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="10 digit number"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">WhatsApp Number *</label>
                  <input
                    type="tel"
                    name="whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="WhatsApp number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Permanent Address *</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                  placeholder="Street Address"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Bhubaneswar"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">State *</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Odisha"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: ACADEMIC DETAILS */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="font-luxury font-bold text-lg text-white border-b border-white/5 pb-2 mb-4">
                Academic & Profile Credentials
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Highest Qualification *</label>
                  <select
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="BTECH">B.Tech</option>
                    <option value="BCA">BCA</option>
                    <option value="BSC">B.Sc</option>
                    <option value="MCA">MCA</option>
                    <option value="MSC">M.Sc</option>
                    <option value="BBA">BBA</option>
                    <option value="BA">BA</option>
                    <option value="OTHER">Other Graduate</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">College/University Name *</label>
                  <input
                    type="text"
                    name="collegeName"
                    required
                    value={formData.collegeName}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter college name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Graduation Year *</label>
                  <input
                    type="number"
                    name="graduationYear"
                    required
                    value={formData.graduationYear}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="e.g. 2025"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Percentage / CGPA *</label>
                  <input
                    type="text"
                    name="percentage"
                    required
                    value={formData.percentage}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="e.g. 78% or 8.2 CGPA"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Do you have a Career Gap? *</label>
                  <select
                    name="careerGap"
                    value={formData.careerGap}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="NO">No Gap</option>
                    <option value="1_YEAR">1 Year Gap</option>
                    <option value="2_YEARS">2 Years Gap</option>
                    <option value="3_PLUS_YEARS">3+ Years Gap</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Current Status *</label>
                  <select
                    name="currentStatus"
                    value={formData.currentStatus}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="STUDENT">Final Year Student</option>
                    <option value="UNEMPLOYED">Unemployed Graduate</option>
                    <option value="WORKING">Working (Non-IT Role)</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: COURSE & PREFERENCE */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="font-luxury font-bold text-lg text-white border-b border-white/5 pb-2 mb-4">
                Course Selection & Profile
              </h3>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Preferred Training Track *</label>
                <select
                  name="preferredCourse"
                  value={formData.preferredCourse}
                  onChange={handleChange}
                  className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                >
                  <option value="FULL_STACK">Full Stack Web Development Track (4 Months)</option>
                  <option value="QA_AUTOMATION">QA Test Automation Track (4 Months)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Why do you want to join TEA? *</label>
                <textarea
                  name="whyJoin"
                  required
                  rows={5}
                  value={formData.whyJoin}
                  onChange={handleChange}
                  className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Explain your motivation and career objectives in 3-4 sentences."
                />
              </div>
            </motion.div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-white/5">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(prev => prev - 1)}
                className="bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 px-6 rounded-md border border-white/10 transition-colors text-sm"
              >
                Previous Step
              </button>
            ) : (
              <div />
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={saveDraft}
                className="bg-white/5 hover:bg-white/10 text-gray-300 font-medium py-2.5 px-6 rounded-md border border-white/10 hover:border-gold/30 transition-all flex items-center gap-1.5 text-sm"
              >
                <Save className="w-4 h-4 text-gold" />
                Save Draft
              </button>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-gold to-amber-500 text-black font-semibold py-2.5 px-6 rounded-md hover:scale-102 transition-all flex items-center gap-1.5 text-sm disabled:opacity-50"
              >
                {step < 3 ? 'Next Step' : isSubmitting ? 'Submitting...' : 'Submit Application'}
                {step < 3 ? <ArrowLeft className="w-4 h-4 rotate-180" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
