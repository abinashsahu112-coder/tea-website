'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, MessageSquare, Award, CheckCircle, 
  ChevronDown, ChevronUp, Clock, Star
} from 'lucide-react';
import { motion } from 'framer-motion';

const COMPANIES = [
  { name: 'TCS', logo: 'tcs' },
  { name: 'Infosys', logo: 'infosys' },
  { name: 'Wipro', logo: 'wipro' },
  { name: 'Accenture', logo: 'accenture' },
  { name: 'Samsung', logo: 'samsung' },
  { name: 'Capgemini', logo: 'capgemini' },
  { name: 'IBM', logo: 'ibm' },
  { name: 'Tech Mahindra', logo: 'techmahindra' },
  { name: 'UST', logo: 'ust' },
  { name: 'Boeing', logo: 'boeing' },
  { name: 'Deloitte', logo: 'deloitte' },
  { name: 'LTIMindtree', logo: 'ltimindtree' }
];

interface Mentor {
  id: string;
  name: string;
  role: string;
  experience: string;
  currentCompany: string;
  previousCompanies: string;
  image: string;
  linkedinUrl: string;
}

interface Batch {
  id: string;
  name: string;
  course: string;
  startDate: string;
  seatLimit: number;
  seatsAvailable: number;
}

interface LandingPageProps {
  initialMentors: Mentor[];
  initialBatches: Batch[];
}

export default function LandingPageClient({ initialMentors, initialBatches }: LandingPageProps) {
  const [activeCourseTab, setActiveCourseTab] = useState<'fs' | 'qa'>('fs');
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  
  // Custom simple countdown state
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, minutes: 45, seconds: 30 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        clearInterval(interval);
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { title: '4 Months Program', desc: 'Accelerated execution mode' },
    { title: 'Full Stack Development', desc: 'MERN & TypeScript tracks' },
    { title: 'Full stack QA/SDET', desc: 'Selenium, Playwright & API' },
    { title: '6+ Real Projects', desc: 'Production level experience' },
    { title: 'Mock Interviews', desc: 'By real MNC recruiters' },
    { title: 'Career Guidance', desc: '100% placement support' }
  ];

  const journeySteps = [
    { name: 'Study', letter: 'S', number: '01', title: 'Concepts with Mentor Guidance', desc: 'Interactive sessions directly with working professionals, establishing strong coding and architectural foundation.' },
    { name: 'Knowledge Practice', letter: 'K', number: '02', title: 'Daily Assignments & Code Reviews', desc: 'Hands-on coding exercises reviewed by mentors to ensure industry-grade quality and clean code standards.' },
    { name: 'Industry Projects', letter: 'I', number: '03', title: 'Industry-Level Implementations', desc: 'Build enterprise-grade SaaS and automated QA testing frameworks. Showcase real deployments in your portfolio.' },
    { name: 'Live Interviews', letter: 'L', number: '04', title: 'Rigorous Mock Interview Rounds', desc: 'Behavioral, system design, and coding interview prep with actual Senior Architects to build interview confidence.' },
    { name: 'Launch Career', letter: 'L', number: '05', title: 'Placement & Career Launch', desc: 'Resume shortlisting, LinkedIn profile optimizations, direct placement drives, and salary negotiation support.' }
  ];

  const whyChooseUs = [
    { title: 'MNC Mentors', desc: 'Learn directly from experts working in top-tier global IT firms.' },
    { title: 'Real Projects', desc: 'No dummy coding. Build applications deployed live to cloud providers.' },
    { title: 'Resume Building', desc: 'Get a tailor-made resume structured for automated ATS scanning.' },
    { title: 'LinkedIn Optimization', desc: 'Revamp your profile to attract inbound recruiter queries directly.' },
    { title: 'Mock Interviews', desc: 'Conducted under realistic time-bound formats with actual feedback.' },
    { title: 'Communication Skills', desc: 'Specially designed sessions for client interaction and soft skills.' },
    { title: 'Career Guidance', desc: 'Personalized career path mappings for continuous long-term growth.' },
    { title: 'Placement Preparation', desc: 'Extensive coding assessment preparation and placement references.' }
  ];

  const successStories = [
    {
      name: 'Aditya Dash',
      course: 'Full Stack Development',
      currentCompany: 'Capgemini',
      package: '₹7.5 LPA',
      review: 'Coming from a B.Sc background, coding seemed impossible. The mentors at TEA helped me bridge the gap with practical projects. Highly recommended!',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150'
    },
    {
      name: 'Soumya Mohanty',
      course: 'QA Automation Track',
      currentCompany: 'Accenture',
      package: '₹6.8 LPA',
      review: 'The mock interviews and resume reviews were game changers. I cracked my interview in the first go. Thanks to Rahul Sir and the team.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    {
      name: 'Manish Sahu',
      course: 'Full Stack Development',
      currentCompany: 'Wipro',
      package: '₹8.0 LPA',
      review: 'I had a 2-year career gap, but the placement preparation at TEA got me direct interview opportunities. Currently working as a React Developer!',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150'
    }
  ];

  const faqs = [
    { q: 'Who can join TEA?', a: 'Any graduate seeking a software career can join. We have successfully trained graduates from BCA, B.Sc, B.Tech, MCA, M.Sc, BBA, BA, and non-technical fields.' },
    { q: 'Is prior coding experience required?', a: 'No, we start from the absolute basics. You will learn HTML, CSS, JavaScript, and programming fundamentals from scratch before moving to advanced tracks.' },
    { q: 'What is the duration of the program?', a: 'Both the Full Stack Development and QA Automation tracks have an intensive duration of 4 months, featuring classes, assignments, and mock interviews.' },
    { q: 'Is placement guaranteed?', a: 'While we do not sell fake "guarantees," we offer 100% placement assistance, resume formatting, mock tests, direct partner placement drives, and referral linkages. If you execute our curriculum, you will get placed.' },
    { q: 'What kind of projects will I build?', a: 'Full Stack students build real-world SaaS apps with authorization, APIs, and databases. QA Automation students build automated regression test suites, API test platforms, and CI/CD pipelines.' },
    { q: 'Will I get mock interviews with actual IT professionals?', a: 'Yes. Every single mock interview is taken by working IT professionals (QA Leads, Tech Architects, Senior Engineers) who simulate real MNC rounds.' }
  ];

  const renderCompanyLogo = (logo: string) => {
    switch (logo) {
      case 'tcs':
        return (
          <svg className="h-6 w-auto" viewBox="0 0 100 30" fill="currentColor">
            <path d="M10 5 L18 15 L10 25 L8 23 L14 15 L8 7 Z" />
            <text x="24" y="20" fontStyle="italic" fontWeight="bold" fontSize="13">TATA</text>
          </svg>
        );
      case 'infosys':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 100 30" fill="currentColor">
            <text x="0" y="20" fontWeight="bold" fontSize="17" letterSpacing="0.5">Infosys</text>
          </svg>
        );
      case 'wipro':
        return (
          <svg className="h-6 w-auto" viewBox="0 0 100 30" fill="currentColor">
            <circle cx="15" cy="15" r="9" stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="3,2"/>
            <circle cx="15" cy="15" r="5" fill="currentColor"/>
            <text x="32" y="20" fontWeight="bold" fontSize="13">wipro</text>
          </svg>
        );
      case 'accenture':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 110 30" fill="currentColor">
            <text x="0" y="20" fontWeight="bold" fontSize="15">accenture</text>
            <path d="M80 6 L87 13 L80 20 L83 20 L90 13 L83 6 Z" className="text-gold fill-current" />
          </svg>
        );
      case 'samsung':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 110 30" fill="currentColor">
            <ellipse cx="55" cy="15" rx="52" ry="12" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            <text x="18" y="19" fontWeight="bold" fontSize="11" letterSpacing="1.2">SAMSUNG</text>
          </svg>
        );
      case 'capgemini':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 110 30" fill="currentColor">
            <path d="M5 8 C10 8, 15 12, 12 24 C8 24, 4 20, 5 8" />
            <text x="22" y="20" fontWeight="bold" fontSize="13">Capgemini</text>
          </svg>
        );
      case 'ibm':
        return (
          <svg className="h-6 w-auto" viewBox="0 0 80 30" fill="currentColor">
            <text x="0" y="22" fontWeight="bold" fontSize="24" letterSpacing="2" style={{ textDecoration: 'line-through', textDecorationThickness: '3px' }}>IBM</text>
          </svg>
        );
      case 'techmahindra':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 110 30" fill="currentColor">
            <path d="M5 5 H20 V9 H5 Z M12 5 V23 H17 V5 Z" />
            <text x="26" y="20" fontWeight="bold" fontSize="11">TechM</text>
          </svg>
        );
      case 'ust':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 80 30" fill="currentColor">
            <circle cx="12" cy="15" r="7" />
            <text x="26" y="20" fontWeight="bold" fontSize="15">UST</text>
          </svg>
        );
      case 'boeing':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 110 30" fill="currentColor">
            <circle cx="12" cy="15" r="7" stroke="currentColor" strokeWidth="1.2" fill="none"/>
            <path d="M8 15 L22 10 L18 18 Z" />
            <text x="26" y="19" fontWeight="bold" fontSize="13">BOEING</text>
          </svg>
        );
      case 'deloitte':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 90 30" fill="currentColor">
            <text x="0" y="20" fontWeight="bold" fontSize="15">Deloitte</text>
            <circle cx="62" cy="18" r="2" className="text-emerald fill-current" />
          </svg>
        );
      case 'ltimindtree':
        return (
          <svg className="h-5 w-auto" viewBox="0 0 110 30" fill="currentColor">
            <path d="M4 22 L12 6 L20 22 Z" fill="none" stroke="currentColor" strokeWidth="1.8"/>
            <text x="26" y="19" fontWeight="bold" fontSize="11">LTIMindtree</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A0A0A]">
      {/* Background Decorative Blurs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-radial-gradient pulse-glow-gold rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-radial-emerald pulse-glow-gold rounded-full pointer-events-none -z-10" />

      {/* HERO SECTION */}
      <section className="relative px-6 pt-16 pb-24 md:pt-24 md:pb-36 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gold text-xs font-semibold tracking-wider uppercase mb-8"
        >
          <Award className="w-4 h-4 text-gold" />
          Transform Your Career Path
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-luxury font-bold text-4xl md:text-6xl lg:text-7xl leading-tight text-white mb-6 max-w-5xl"
        >
          From Graduate to <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold via-yellow-200 to-emerald">
            Software Engineer
          </span> in 4 Months
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl max-w-3xl leading-relaxed mb-12"
        >
          Learn directly from real-time IT professionals working in top MNCs. Build production-ready projects, crack technical interviews, and launch your software career.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <Link
            href="/apply"
            className="bg-gradient-to-r from-gold to-amber-500 text-black font-semibold px-8 py-4 rounded-md shadow-lg shadow-gold/25 hover:shadow-gold/45 hover:scale-102 transition-all flex items-center justify-center gap-2 group"
          >
            Apply for Admission
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="https://wa.me/919876543210?text=Hi! I want to enquire about admission to TEA."
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 hover:bg-white/10 text-white font-medium px-8 py-4 rounded-md border border-white/10 hover:border-gold/30 transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5 text-emerald" />
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* STATISTICS CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 w-full mt-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-card p-6 rounded-xl flex flex-col items-center justify-center text-center group"
            >
              <h3 className="font-luxury font-bold text-white text-base md:text-lg mb-2 group-hover:text-gold transition-colors">
                {stat.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PLACEMENT PARTNERS */}
      <section className="border-y border-white/5 bg-[#111827]/40 py-12 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
          <h2 className="font-luxury font-bold text-lg md:text-xl text-gray-300 uppercase tracking-widest">
            Our Experts Work At Top MNCs
          </h2>
        </div>
        
        {/* Animated Marquee */}
        <div className="animate-marquee">
          <div className="flex gap-12 md:gap-20 px-4">
            {COMPANIES.map((company, index) => (
              <div key={index} className="flex flex-col items-center justify-center gap-2.5 group cursor-default min-w-[120px]">
                <span className="font-luxury font-bold text-xs text-gray-400 group-hover:text-gold transition-colors tracking-widest uppercase">
                  {company.name}
                </span>
                <div className="h-6 text-gray-600 group-hover:text-gold transition-colors">
                  {renderCompanyLogo(company.logo)}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-12 md:gap-20 px-4">
            {COMPANIES.map((company, index) => (
              <div key={`dup-${index}`} className="flex flex-col items-center justify-center gap-2.5 group cursor-default min-w-[120px]">
                <span className="font-luxury font-bold text-xs text-gray-400 group-hover:text-gold transition-colors tracking-widest uppercase">
                  {company.name}
                </span>
                <div className="h-6 text-gray-600 group-hover:text-gold transition-colors">
                  {renderCompanyLogo(company.logo)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT JOURNEY */}
      <section id="journey" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-luxury font-semibold text-gold tracking-widest text-sm uppercase mb-3">
            The Roadmap to Success
          </h2>
          <h3 className="font-luxury font-bold text-3xl md:text-5xl text-white">
            Your 5-Step Execution Journey
          </h3>
          <p className="text-gray-400 text-base max-w-xl mx-auto mt-4">
            How we transform motivated graduates into professional software engineers in 4 months.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative">
          {journeySteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-xl relative group"
            >
              <div className="absolute top-4 right-6 font-luxury font-bold text-4xl text-white/5 group-hover:text-gold/10 transition-colors">
                {step.number}
              </div>
              <div className="w-12 h-12 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center mb-6">
                <span className="font-luxury font-bold text-gold text-lg">{step.letter}</span>
              </div>
              <h4 className="font-luxury font-semibold text-lg text-white group-hover:text-gold transition-colors mb-2">
                {step.name}
              </h4>
              <h5 className="text-xs text-emerald font-semibold uppercase tracking-wider mb-4">
                {step.title}
              </h5>
              <p className="text-gray-400 text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* UPCOMING BATCHES (WITH COUNTDOWN) */}
      <section className="px-6 py-12 max-w-7xl mx-auto">
        <div className="glass-card border-gold/20 bg-gradient-to-r from-[#111827] via-[#0A0A0A] to-[#111827] p-8 md:p-12 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase mb-4">
              <Clock className="w-3.5 h-3.5" />
              Limited Seats Available
            </div>
            <h3 className="font-luxury font-bold text-2xl md:text-4xl text-white mb-4">
              Upcoming Batches Start Soon!
            </h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
              Admissions are open for our upcoming cohorts. Lock in your seat before registration closes. Count down to seat allocation deadline:
            </p>

            {/* Countdown timers */}
            <div className="flex gap-4">
              {[
                { label: 'Days', val: timeLeft.days },
                { label: 'Hours', val: timeLeft.hours },
                { label: 'Mins', val: timeLeft.minutes },
                { label: 'Secs', val: timeLeft.seconds }
              ].map((time, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center font-luxury font-bold text-white text-xl md:text-2xl">
                    {time.val.toString().padStart(2, '0')}
                  </div>
                  <span className="text-[10px] text-gray-400 uppercase font-semibold mt-1.5">{time.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-96 flex flex-col gap-6">
            {initialBatches.map((batch) => {
              const seatsPercent = ((batch.seatLimit - batch.seatsAvailable) / batch.seatLimit) * 100;
              return (
                <div key={batch.id} className="bg-white/5 p-6 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-luxury font-semibold text-white text-sm md:text-base">
                      {batch.name}
                    </h4>
                    <span className="text-xs font-semibold text-gold">
                      {batch.startDate}
                    </span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mb-3">
                    <div 
                      className="bg-gradient-to-r from-gold to-emerald h-full rounded-full transition-all duration-500" 
                      style={{ width: `${seatsPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Seats remaining:</span>
                    <span className="font-bold text-emerald">{batch.seatsAvailable} / {batch.seatLimit} left</span>
                  </div>
                </div>
              );
            })}
            <Link 
              href="/register" 
              className="bg-[#00E5A8] hover:bg-[#00E5A8]/90 text-black font-semibold text-center py-3.5 rounded-md shadow-lg shadow-emerald/10 hover:shadow-emerald/20 hover:scale-102 transition-all text-sm uppercase tracking-wider"
            >
              Reserve My Seat (Pay Registration)
            </Link>
          </div>
        </div>
      </section>

      {/* COURSES TRACK */}
      <section id="courses" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-luxury font-semibold text-emerald tracking-widest text-sm uppercase mb-3">
            Choose Your Track
          </h2>
          <h3 className="font-luxury font-bold text-3xl md:text-5xl text-white">
            Job-Ready Specialized Courses
          </h3>
          <p className="text-gray-400 text-base max-w-xl mx-auto mt-4">
            Curated syllabus aligned with current MNC requirements. Practical executions only.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/5 border border-white/10 p-1.5 rounded-lg flex">
            <button
              onClick={() => setActiveCourseTab('fs')}
              className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-all ${
                activeCourseTab === 'fs' 
                  ? 'bg-gradient-to-r from-gold to-amber-500 text-black shadow-md' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Full Stack Web Development
            </button>
            <button
              onClick={() => setActiveCourseTab('qa')}
              className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-all ${
                activeCourseTab === 'qa' 
                  ? 'bg-gradient-to-r from-gold to-amber-500 text-black shadow-md' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              QA Automation Track
            </button>
          </div>
        </div>

        {/* Course Details Display */}
        <div className="glass-card p-8 md:p-12 rounded-2xl">
          {activeCourseTab === 'fs' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <h4 className="font-luxury font-bold text-2xl md:text-3xl text-white mb-4">
                  Full Stack Development Track
                </h4>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                  Build scalable and responsive enterprise web applications. Master complete client-server architectures, database design, rest APIs, state management, and modern deployment cycles.
                </p>

                <h5 className="font-semibold text-gold text-sm uppercase tracking-wider mb-4">Topics Covered:</h5>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    'HTML & CSS', 'JavaScript (ES6+)', 'TypeScript', 'React.js', 
                    'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git & GitHub', 
                    'Docker Basics', 'AWS Deployment', 'System Design'
                  ].map((topic, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-emerald shrink-0" />
                      {topic}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white/5 border border-white/10 p-8 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
                    <span className="text-gray-400 text-sm">Course Duration</span>
                    <span className="font-bold text-white">4 Months</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
                    <span className="text-gray-400 text-sm">Real Projects Built</span>
                    <span className="font-bold text-gold">6+ Projects</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
                    <span className="text-gray-400 text-sm">Placement Opportunities</span>
                    <span className="font-bold text-emerald">Unlimited Referrals</span>
                  </div>
                </div>
                <Link
                  href="/apply?course=FullStack"
                  className="bg-white/10 hover:bg-gold hover:text-black hover:shadow-lg transition-all py-3 text-center rounded-md font-semibold text-sm flex items-center justify-center gap-2 group"
                >
                  Apply For Full Stack Dev
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <h4 className="font-luxury font-bold text-2xl md:text-3xl text-white mb-4">
                  QA Automation Track
                </h4>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                  Become a test automation specialist. Master UI testing frameworks, API validations, SQL databases, Agile testing structures, continuous integration tools, and automation framework design.
                </p>

                <h5 className="font-semibold text-gold text-sm uppercase tracking-wider mb-4">Topics Covered:</h5>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    'Manual Testing', 'Agile Methodology', 'Selenium WebDriver', 
                    'Playwright', 'Java & TypeScript', 'API Testing (Postman)', 
                    'SQL Queries', 'Jenkins CI/CD', 'Framework Architecture', 
                    'Git & Github', 'TestNG/JUnit', 'Mobile Testing'
                  ].map((topic, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-emerald shrink-0" />
                      {topic}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white/5 border border-white/10 p-8 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
                    <span className="text-gray-400 text-sm">Course Duration</span>
                    <span className="font-bold text-white">4 Months</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
                    <span className="text-gray-400 text-sm">Real Projects Built</span>
                    <span className="font-bold text-gold">5+ Frameworks</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
                    <span className="text-gray-400 text-sm">Placement Opportunities</span>
                    <span className="font-bold text-emerald">Unlimited Referrals</span>
                  </div>
                </div>
                <Link
                  href="/apply?course=QAAutomation"
                  className="bg-white/10 hover:bg-gold hover:text-black hover:shadow-lg transition-all py-3 text-center rounded-md font-semibold text-sm flex items-center justify-center gap-2 group"
                >
                  Apply For QA Automation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* WHY TEA */}
      <section id="why-tea" className="px-6 py-24 bg-[#111827]/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-luxury font-semibold text-gold tracking-widest text-sm uppercase mb-3">
              The TEA Edge
            </h2>
            <h3 className="font-luxury font-bold text-3xl md:text-5xl text-white">
              Why Students Choose Us
            </h3>
            <p className="text-gray-400 text-base max-w-xl mx-auto mt-4">
              We remove academic theoretical fluff and focus 100% on professional capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="glass-card p-6 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-emerald/10 border border-emerald/30 flex items-center justify-center mb-4">
                  <Star className="w-5 h-5 text-emerald" />
                </div>
                <h4 className="font-luxury font-semibold text-white text-base mb-2">{item.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENTORS SHOWCASE */}
      <section id="mentors" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-luxury font-semibold text-emerald tracking-widest text-sm uppercase mb-3">
            Expert Guidance
          </h2>
          <h3 className="font-luxury font-bold text-3xl md:text-5xl text-white">
            Learn From Industry Leaders
          </h3>
          <p className="text-gray-400 text-base max-w-xl mx-auto mt-4">
            Mentors with active engineering roles at top MNCs, teaching actual standard practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {initialMentors.map((mentor) => (
            <div key={mentor.id} className="glass-card p-6 rounded-xl flex flex-col sm:flex-row gap-6 items-center">
              <img 
                src={mentor.image} 
                alt={mentor.name} 
                className="w-24 h-24 rounded-full object-cover border-2 border-gold shadow-md"
              />
              <div className="flex-1 text-center sm:text-left">
                <h4 className="font-luxury font-bold text-lg text-white mb-0.5">{mentor.name}</h4>
                <p className="text-xs text-gold font-semibold mb-2">{mentor.role}</p>
                <div className="text-xs text-gray-400 mb-4 space-y-1">
                  <div>Experience: <span className="text-white font-medium">{mentor.experience}</span></div>
                  <div>Current: <span className="text-white font-medium">{mentor.currentCompany}</span></div>
                  <div>Previous: <span className="text-white font-medium">{mentor.previousCompanies}</span></div>
                </div>
                <a 
                  href={mentor.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald hover:text-emerald/80 transition-colors"
                >
                  View Profile
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SUCCESS STORIES */}
      <section id="testimonials" className="px-6 py-24 bg-[#111827]/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-luxury font-semibold text-gold tracking-widest text-sm uppercase mb-3">
              Success Stories
            </h2>
            <h3 className="font-luxury font-bold text-3xl md:text-5xl text-white">
              Graduate Placements & Packages
            </h3>
            <p className="text-gray-400 text-base max-w-xl mx-auto mt-4">
              Real success from actual alumni. Transitioning into top organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, i) => (
              <div key={i} className="glass-card p-8 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-4 text-gold">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed italic mb-6">
                    &ldquo;{story.review}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                  <img 
                    src={story.image} 
                    alt={story.name} 
                    className="w-12 h-12 rounded-full object-cover border border-emerald"
                  />
                  <div>
                    <h4 className="font-semibold text-white text-sm">{story.name}</h4>
                    <div className="text-xs text-gray-400">{story.course}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-bold bg-emerald/10 border border-emerald/20 text-emerald px-1.5 py-0.5 rounded">
                        {story.currentCompany}
                      </span>
                      <span className="text-[10px] font-bold bg-gold/10 border border-gold/20 text-gold px-1.5 py-0.5 rounded">
                        {story.package}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="px-6 py-24 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-luxury font-semibold text-emerald tracking-widest text-sm uppercase mb-3">
            Got Questions?
          </h2>
          <h3 className="font-luxury font-bold text-3xl md:text-5xl text-white">
            Frequently Asked Queries
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card rounded-xl overflow-hidden">
              <button
                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                className="w-full p-6 text-left flex items-center justify-between gap-4"
              >
                <span className="font-luxury font-semibold text-white text-sm md:text-base">
                  {faq.q}
                </span>
                {faqOpen === i ? (
                  <ChevronUp className="w-5 h-5 text-gold shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gold shrink-0" />
                )}
              </button>
              {faqOpen === i && (
                <div className="p-6 pt-0 text-sm text-gray-400 leading-relaxed border-t border-white/5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 pb-24 max-w-5xl mx-auto">
        <div className="glass-card p-10 md:p-16 rounded-2xl text-center bg-radial-gradient">
          <h3 className="font-luxury font-bold text-2xl md:text-4xl text-white mb-4">
            Start Your Software Engineering Career Today
          </h3>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Have questions about fees, training curriculum, or batch dates? Reach out to our admissions department directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/apply"
              className="bg-gradient-to-r from-gold to-amber-500 text-black font-semibold px-8 py-3.5 rounded-md hover:scale-102 transition-all flex items-center justify-center gap-1.5"
            >
              Fill Admission Form
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/919876543210?text=Hi! I want details about TEA."
              target="_blank"
              rel="noreferrer"
              className="bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-3.5 rounded-md border border-white/10 hover:border-gold/30 transition-all flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4 text-emerald" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
