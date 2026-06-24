'use client';

import React, { useState } from 'react';
import { 
  Users, CheckCircle2, XCircle, Trash2, Plus, 
  Mail, Calendar, BarChart3, ShieldAlert, Award
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Admission {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  preferredCourse: string;
  qualification: string;
  percentage: string;
  status: string;
  createdAt: any;
}

interface Registration {
  id: string;
  studentName: string;
  email: string;
  mobile: string;
  course: string;
  registrationId: string;
  paymentId: string;
  amount: number;
  createdAt: any;
}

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

interface AdminDashboardClientProps {
  admissions: Admission[];
  registrations: Registration[];
  mentors: Mentor[];
  batches: Batch[];
}

export default function AdminDashboardClient({ 
  admissions: initialAdmissions, 
  registrations: initialRegistrations, 
  mentors: initialMentors, 
  batches: initialBatches 
}: AdminDashboardClientProps) {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'overview' | 'admissions' | 'registrations' | 'mentors' | 'batches' | 'broadcast'>('overview');
  
  // State lists
  const [admissions, setAdmissions] = useState<Admission[]>(initialAdmissions);
  const [registrations, setRegistrations] = useState<Registration[]>(initialRegistrations);
  const [mentors, setMentors] = useState<Mentor[]>(initialMentors);
  const [batches, setBatches] = useState<Batch[]>(initialBatches);

  // Forms state
  const [newMentor, setNewMentor] = useState({
    name: '',
    role: '',
    experience: '',
    currentCompany: '',
    previousCompanies: '',
    image: '',
    linkedinUrl: ''
  });

  const [broadcastEmail, setBroadcastEmail] = useState({
    subject: '',
    body: '',
    target: 'ALL' // ALL, FULL_STACK, QA_AUTOMATION
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Analytics Calculations
  const totalRevenue = registrations.reduce((sum, r) => sum + r.amount, 0);
  const totalAdmissionsCount = admissions.length;
  const totalRegistrationsCount = registrations.length;
  const fsRegsCount = registrations.filter(r => r.course === 'FULL_STACK').length;
  const qaRegsCount = registrations.filter(r => r.course === 'QA_AUTOMATION').length;

  // Actions
  const handleAdmissionStatus = async (id: string, newStatus: 'APPROVED' | 'REJECTED') => {
    try {
      const res = await fetch('/api/admin/admissions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      });
      if (res.ok) {
        setAdmissions(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
        setStatusMessage(`Admission ${newStatus.toLowerCase()} successfully!`);
        setTimeout(() => setStatusMessage(''), 3000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddMentor = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/admin/mentors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMentor)
      });
      if (res.ok) {
        const added = await res.json();
        setMentors(prev => [added, ...prev]);
        setNewMentor({
          name: '', role: '', experience: '',
          currentCompany: '', previousCompanies: '',
          image: '', linkedinUrl: ''
        });
        setStatusMessage('Mentor added successfully!');
        setTimeout(() => setStatusMessage(''), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteMentor = async (id: string) => {
    if (!confirm('Are you sure you want to delete this mentor?')) return;
    try {
      const res = await fetch(`/api/admin/mentors?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMentors(prev => prev.filter(m => m.id !== id));
        setStatusMessage('Mentor deleted successfully!');
        setTimeout(() => setStatusMessage(''), 3000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateBatchSeats = async (id: string, change: number) => {
    const batch = batches.find(b => b.id === id);
    if (!batch) return;
    const newSeats = Math.max(0, batch.seatsAvailable + change);
    try {
      const res = await fetch('/api/admin/batches', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, seatsAvailable: newSeats })
      });
      if (res.ok) {
        setBatches(prev => prev.map(b => b.id === id ? { ...b, seatsAvailable: newSeats } : b));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');
    try {
      const res = await fetch('/api/admin/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(broadcastEmail)
      });
      if (res.ok) {
        setStatusMessage('Bulk emails broadcast completed successfully!');
        setBroadcastEmail({ subject: '', body: '', target: 'ALL' });
        setTimeout(() => setStatusMessage(''), 4000);
      } else {
        setStatusMessage('Failed to trigger broadcast.');
      }
    } catch (e) {
      console.error(e);
      setStatusMessage('Network error during broadcast.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-white/5 bg-[#111827]/40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="TEA Logo" 
            className="h-10 w-auto object-contain"
          />
          <div>
            <h1 className="font-luxury font-bold text-sm md:text-base tracking-wider">
              Admin Control Center
            </h1>
            <p className="text-[10px] text-gray-400">Manage admission pipelines, mentors, and cohorts</p>
          </div>
        </div>

        <button 
          onClick={() => {
            document.cookie = "tea_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
            router.push('/login');
          }}
          className="text-xs text-gray-400 hover:text-red-400 transition-colors py-1.5 px-3 rounded bg-white/5 border border-white/10"
        >
          Sign Out
        </button>
      </header>

      {/* Main Grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          {[
            { id: 'overview', label: 'Analytics & Overview', icon: BarChart3 },
            { id: 'admissions', label: 'Admission Pipelines', icon: ShieldAlert },
            { id: 'registrations', label: 'Paid Registrations', icon: Users },
            { id: 'mentors', label: 'Mentor Directory', icon: Award },
            { id: 'batches', label: 'Cohort Manager', icon: Calendar },
            { id: 'broadcast', label: 'Bulk Emailer', icon: Mail }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full p-3 rounded-lg text-left text-xs font-semibold uppercase tracking-wider flex items-center gap-2.5 transition-all ${
                  active 
                    ? 'bg-gold/10 border border-gold/30 text-gold' 
                    : 'bg-transparent border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Panel */}
        <div className="lg:col-span-9 space-y-6">
          {statusMessage && (
            <div className="p-3.5 rounded bg-emerald/10 border border-emerald/20 text-emerald text-xs text-center">
              {statusMessage}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Analytics widgets */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Total Revenue', val: `INR ${totalRevenue}`, desc: 'Registration fee collections' },
                  { title: 'Registrations', val: totalRegistrationsCount, desc: 'Paid student seat reserves' },
                  { title: 'Admissions Pipeline', val: totalAdmissionsCount, desc: 'Incoming applications' }
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-6 rounded-xl border-white/5 text-center">
                    <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block mb-2">{stat.title}</span>
                    <h3 className="font-luxury font-bold text-2xl md:text-3xl text-gold">{stat.val}</h3>
                    <p className="text-[10px] text-gray-400 mt-2">{stat.desc}</p>
                  </div>
                ))}
              </div>

              {/* Course allocation analytics */}
              <div className="glass-card p-6 rounded-xl border-white/5">
                <h3 className="font-luxury font-semibold text-white tracking-wider text-sm mb-4">Registration Demographics</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Full Stack Web Development</span>
                      <span className="font-bold text-gold">{fsRegsCount} Students</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gold h-full rounded-full transition-all" 
                        style={{ width: `${totalRegistrationsCount ? (fsRegsCount / totalRegistrationsCount) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>QA Test Automation</span>
                      <span className="font-bold text-emerald">{qaRegsCount} Students</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald h-full rounded-full transition-all" 
                        style={{ width: `${totalRegistrationsCount ? (qaRegsCount / totalRegistrationsCount) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ADMISSIONS TAB */}
          {activeTab === 'admissions' && (
            <div className="space-y-4">
              <h3 className="font-luxury font-bold text-lg text-white">Admissions Pipeline</h3>
              {admissions.length === 0 ? (
                <p className="text-gray-400 text-xs italic">No admission forms submitted yet.</p>
              ) : (
                <div className="space-y-4">
                  {admissions.map((a) => (
                    <div key={a.id} className="glass-card p-5 rounded-xl border-white/5 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-white text-sm">{a.fullName}</h4>
                          <div className="text-[10px] text-gray-400 mt-1 space-x-2">
                            <span>Email: <strong className="text-white">{a.email}</strong></span>
                            <span>Mobile: <strong className="text-white">{a.mobile}</strong></span>
                          </div>
                        </div>
                        <span className={`text-[9px] py-0.5 px-2 rounded font-bold uppercase ${
                          a.status === 'APPROVED' ? 'bg-emerald/10 border border-emerald/20 text-emerald' :
                          a.status === 'REJECTED' ? 'bg-red-500/10 border border-red-500/20 text-red-400' :
                          'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400'
                        }`}>
                          {a.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4 bg-black/40 p-3 rounded border border-white/5 text-xs">
                        <div>
                          <span className="text-[9px] text-gray-500 uppercase font-semibold">Course</span>
                          <p className="text-white font-medium mt-0.5">{a.preferredCourse === 'FULL_STACK' ? 'Full Stack' : 'QA Automation'}</p>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-500 uppercase font-semibold">Qualification</span>
                          <p className="text-white font-medium mt-0.5">{a.qualification}</p>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-500 uppercase font-semibold">CGPA/Percentage</span>
                          <p className="text-white font-medium mt-0.5">{a.percentage}</p>
                        </div>
                      </div>

                      {a.status === 'PENDING' && (
                        <div className="flex gap-3 justify-end pt-2 border-t border-white/5">
                          <button
                            onClick={() => handleAdmissionStatus(a.id, 'REJECTED')}
                            className="bg-white/5 hover:bg-red-500/10 text-xs py-1.5 px-3 rounded border border-white/10 hover:border-red-500/30 flex items-center gap-1"
                          >
                            <XCircle className="w-3.5 h-3.5 text-red-500" />
                            Reject
                          </button>
                          <button
                            onClick={() => handleAdmissionStatus(a.id, 'APPROVED')}
                            className="bg-emerald/10 hover:bg-emerald hover:text-black text-xs py-1.5 px-3 rounded border border-emerald/20 flex items-center gap-1 font-semibold transition-all"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald" />
                            Approve
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* REGISTRATIONS TAB */}
          {activeTab === 'registrations' && (
            <div className="space-y-4">
              <h3 className="font-luxury font-bold text-lg text-white">Paid Course Registrations</h3>
              {registrations.length === 0 ? (
                <p className="text-gray-400 text-xs italic">No student registrations logged yet.</p>
              ) : (
                <div className="overflow-x-auto glass-card rounded-xl border-white/5">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-black/50 border-b border-white/10 text-gray-400 font-semibold uppercase tracking-wider">
                        <th className="p-4">Reg ID</th>
                        <th className="p-4">Name</th>
                        <th className="p-4">Track</th>
                        <th className="p-4">Payment ID</th>
                        <th className="p-4">Mobile</th>
                        <th className="p-4">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {registrations.map((r) => (
                        <tr key={r.id} className="hover:bg-white/5">
                          <td className="p-4 font-mono text-gold font-bold">{r.registrationId}</td>
                          <td className="p-4 font-semibold text-white">{r.studentName}</td>
                          <td className="p-4 text-gray-300">{r.course === 'FULL_STACK' ? 'Full Stack' : 'QA Automation'}</td>
                          <td className="p-4 font-mono text-gray-400">{r.paymentId}</td>
                          <td className="p-4 text-gray-400">{r.mobile}</td>
                          <td className="p-4 text-emerald font-bold">INR {r.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* MENTORS TAB */}
          {activeTab === 'mentors' && (
            <div className="space-y-8">
              {/* Add Mentor Form */}
              <div className="glass-card p-6 rounded-xl border-white/5">
                <h3 className="font-luxury font-bold text-sm text-white mb-4 uppercase tracking-wider">Register New Mentor</h3>
                <form onSubmit={handleAddMentor} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <input
                    type="text"
                    placeholder="Mentor Name"
                    required
                    value={newMentor.name}
                    onChange={(e) => setNewMentor(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                  <input
                    type="text"
                    placeholder="Role (e.g. Senior QA Architect)"
                    required
                    value={newMentor.role}
                    onChange={(e) => setNewMentor(prev => ({ ...prev, role: e.target.value }))}
                    className="bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                  <input
                    type="text"
                    placeholder="Years of Experience (e.g. 12 Years)"
                    required
                    value={newMentor.experience}
                    onChange={(e) => setNewMentor(prev => ({ ...prev, experience: e.target.value }))}
                    className="bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                  <input
                    type="text"
                    placeholder="Current Company (e.g. Wipro)"
                    required
                    value={newMentor.currentCompany}
                    onChange={(e) => setNewMentor(prev => ({ ...prev, currentCompany: e.target.value }))}
                    className="bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                  <input
                    type="text"
                    placeholder="Previous Companies (e.g. TCS, Infosys)"
                    required
                    value={newMentor.previousCompanies}
                    onChange={(e) => setNewMentor(prev => ({ ...prev, previousCompanies: e.target.value }))}
                    className="bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold md:col-span-2"
                  />
                  <input
                    type="url"
                    placeholder="Photo URL (use Unsplash image links or Cloudinary)"
                    required
                    value={newMentor.image}
                    onChange={(e) => setNewMentor(prev => ({ ...prev, image: e.target.value }))}
                    className="bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                  <input
                    type="url"
                    placeholder="LinkedIn URL"
                    required
                    value={newMentor.linkedinUrl}
                    onChange={(e) => setNewMentor(prev => ({ ...prev, linkedinUrl: e.target.value }))}
                    className="bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-gold to-amber-500 text-black font-semibold py-2.5 rounded md:col-span-2 hover:scale-101 transition-all uppercase tracking-wider flex items-center justify-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    Register Mentor
                  </button>
                </form>
              </div>

              {/* Mentors list */}
              <div className="space-y-4">
                <h3 className="font-luxury font-bold text-lg text-white">Active Mentors</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mentors.map((m) => (
                    <div key={m.id} className="glass-card p-4 rounded-xl border-white/5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img src={m.image} alt={m.name} className="w-12 h-12 rounded-full object-cover border border-gold" />
                        <div>
                          <h4 className="font-semibold text-white text-xs">{m.name}</h4>
                          <span className="text-[9px] text-gold">{m.role}</span>
                          <span className="text-[9px] text-gray-500 block">Current: {m.currentCompany}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteMentor(m.id)}
                        className="text-gray-400 hover:text-red-400 transition-colors p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BATCHES TAB */}
          {activeTab === 'batches' && (
            <div className="space-y-4">
              <h3 className="font-luxury font-bold text-lg text-white">Cohort & Seats Management</h3>
              <div className="space-y-4">
                {batches.map((b) => (
                  <div key={b.id} className="glass-card p-5 rounded-xl border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h4 className="font-semibold text-white text-sm">{b.name}</h4>
                      <div className="text-[10px] text-gray-500 mt-1 space-x-4">
                        <span>Course: <strong className="text-white">{b.course === 'FULL_STACK' ? 'Full Stack' : 'QA Automation'}</strong></span>
                        <span>Start Date: <strong className="text-white">{b.startDate}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 justify-between bg-black/40 border border-white/5 py-2 px-4 rounded-lg">
                      <div className="text-xs">
                        <span className="text-[10px] text-gray-500 block">Available Seats</span>
                        <strong className="text-gold text-sm">{b.seatsAvailable} / {b.seatLimit}</strong>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateBatchSeats(b.id, -1)}
                          className="w-7 h-7 bg-white/5 border border-white/10 rounded flex items-center justify-center font-bold hover:bg-white/10 text-white"
                        >
                          -
                        </button>
                        <button
                          onClick={() => handleUpdateBatchSeats(b.id, 1)}
                          className="w-7 h-7 bg-white/5 border border-white/10 rounded flex items-center justify-center font-bold hover:bg-white/10 text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BROADCAST TAB */}
          {activeTab === 'broadcast' && (
            <div className="glass-card p-6 rounded-xl border-white/5">
              <h3 className="font-luxury font-bold text-sm text-white mb-4 uppercase tracking-wider">Email Broadcast Terminal</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">
                Draft and dispatch automated emails to your students. Integrates with the Resend API.
              </p>

              <form onSubmit={handleBroadcast} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[9px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Recipient Target</label>
                  <select
                    value={broadcastEmail.target}
                    onChange={(e) => setBroadcastEmail(prev => ({ ...prev, target: e.target.value }))}
                    className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                  >
                    <option value="ALL">All Enrolled Students ({totalRegistrationsCount} recipients)</option>
                    <option value="FULL_STACK">Full Stack Web Dev Students ({fsRegsCount} recipients)</option>
                    <option value="QA_AUTOMATION">QA Test Automation Students ({qaRegsCount} recipients)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    value={broadcastEmail.subject}
                    onChange={(e) => setBroadcastEmail(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold"
                    placeholder="e.g. Schedule Update - July Cohort Orientation"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Message Content (HTML Supported)</label>
                  <textarea
                    required
                    rows={8}
                    value={broadcastEmail.body}
                    onChange={(e) => setBroadcastEmail(prev => ({ ...prev, body: e.target.value }))}
                    className="w-full bg-black border border-white/10 rounded p-2.5 text-white focus:outline-none focus:border-gold resize-none"
                    placeholder="Type the message body here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-gold to-amber-500 text-black font-semibold py-3 rounded hover:scale-101 transition-all uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-4 h-4" />
                  {isSubmitting ? 'Dispatching Broadcast...' : 'Send Broadcast Email'}
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
