import React from 'react';
import { redirect } from 'next/navigation';
import { getAuthUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { 
  LogOut, User as UserIcon, BookOpen, Video, FileText, 
  Award, CreditCard, Calendar, CheckCircle, ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function StudentDashboard() {
  const user = await getAuthUser();

  // Redirect if not logged in or is admin (who should go to admin dashboard)
  if (!user) {
    redirect('/login');
  }

  if (user.role === 'ADMIN') {
    redirect('/dashboard/admin');
  }

  // Fetch student registration details
  const registration = await db.registration.findFirst({
    where: { email: user.email }
  });

  const courseTrack = registration?.course || 'FULL_STACK';

  // Fetch course materials/assignments and recordings based on track
  const recordings = await db.classRecording.findMany({
    where: { course: courseTrack },
    orderBy: { date: 'desc' }
  });

  const assignments = await db.assignment.findMany({
    where: { course: courseTrack },
    orderBy: { dueDate: 'asc' }
  });

  // Action for logging out (server action)
  const logoutAction = async () => {
    'use server';
    const { cookies } = await import('next/headers');
    const cookieStore = await cookies();
    cookieStore.delete('tea_session');
    redirect('/login');
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white">
      {/* Top Banner */}
      <header className="border-b border-white/5 bg-[#111827]/40 backdrop-blur-md sticky top-0 z-20 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <img 
              src="/logo.png" 
              alt="TEA Logo" 
              className="h-10 w-auto object-contain"
            />
          </Link>
          <div>
            <h1 className="font-luxury font-bold text-sm md:text-base tracking-wider">
              Student Workspace
            </h1>
            <p className="text-[10px] text-gray-400">
              Welcome back, {user.name}
            </p>
          </div>
        </div>

        <form action={logoutAction}>
          <button
            type="submit"
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors py-1.5 px-3 rounded bg-white/5 border border-white/10 hover:border-red-500/30"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </form>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDE BAR PROFILE */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6 rounded-xl border-white/5 space-y-4">
            <div className="flex items-center gap-4 border-b border-white/5 pb-4">
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                <UserIcon className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">{user.name}</h3>
                <span className="text-[10px] bg-emerald/10 border border-emerald/20 text-emerald py-0.5 px-2 rounded font-bold uppercase">
                  Active Student
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-gray-400">
              <div className="flex justify-between">
                <span>Email:</span>
                <span className="text-white font-medium">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Mobile:</span>
                <span className="text-white font-medium">{registration?.mobile || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span>Course Track:</span>
                <span className="text-white font-medium">
                  {courseTrack === 'FULL_STACK' ? 'Full Stack Web Dev' : 'QA Test Automation'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Batch:</span>
                <span className="text-gold font-medium">July 2026 Cohort</span>
              </div>
            </div>
          </div>

          {/* FEES STATUS */}
          <div className="glass-card p-6 rounded-xl border-white/5 space-y-4">
            <h3 className="font-luxury font-bold text-xs uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-gold" />
              Fee Ledger
            </h3>
            
            <div className="bg-white/5 border border-white/10 p-4 rounded-lg space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Registration Fee:</span>
                <span className="font-bold text-emerald">PAID (INR {registration?.amount || '1000'})</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Tuition Fee Balance:</span>
                <span className="font-bold text-gold">Under Admission Counseling</span>
              </div>
            </div>
          </div>

          {/* MOCK CERTIFICATE */}
          <div className="glass-card p-6 rounded-xl border-white/5 bg-gradient-to-br from-gold/5 via-transparent to-transparent space-y-4">
            <h3 className="font-luxury font-bold text-xs uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-gold" />
              Course Credentials
            </h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Upon finishing all assignments and cracking the mock interviews, your official verified certificate will unlock.
            </p>
            <div className="border border-white/10 rounded-lg p-6 bg-black/40 text-center opacity-50 cursor-not-allowed">
              <Award className="w-10 h-10 text-gray-500 mx-auto mb-2" />
              <span className="text-[10px] text-gray-400 font-semibold block">CERTIFICATE LOCKED</span>
              <span className="text-[8px] text-gray-500 mt-1 block">Completion Criteria: 100% assignments & mocks</span>
            </div>
          </div>
        </div>

        {/* WORKSPACE AREA */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* CLASS RECORDINGS */}
          <div className="space-y-4">
            <h3 className="font-luxury font-bold text-lg text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-emerald" />
              Recent Class Recordings
            </h3>
            {recordings.length === 0 ? (
              <p className="text-gray-400 text-xs italic">No recordings uploaded yet for your track.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recordings.map((recording) => (
                  <div key={recording.id} className="glass-card p-5 rounded-xl border-white/5 flex flex-col justify-between space-y-4 hover:border-emerald/20 transition-all">
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-gray-500 font-semibold mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-emerald" />
                          {recording.date}
                        </span>
                        <span className="uppercase text-gold">LIVESTREAM RECORD</span>
                      </div>
                      <h4 className="font-luxury font-semibold text-sm text-white leading-relaxed mb-2">
                        {recording.title}
                      </h4>
                    </div>
                    
                    <a 
                      href={recording.url} 
                      target="_blank" 
                      rel="noreferrer"
                      className="bg-emerald/10 hover:bg-emerald text-emerald hover:text-black transition-all py-2 text-center rounded text-xs font-semibold uppercase tracking-wider block"
                    >
                      Watch Recording
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ASSIGNMENTS */}
          <div className="space-y-4">
            <h3 className="font-luxury font-bold text-lg text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-gold" />
              Course Assignments
            </h3>
            
            {assignments.length === 0 ? (
              <p className="text-gray-400 text-xs italic">No assignments assigned yet.</p>
            ) : (
              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <div key={assignment.id} className="glass-card p-6 rounded-xl border-white/5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-luxury font-semibold text-sm text-white">
                          {assignment.title}
                        </h4>
                        <span className="text-[10px] text-red-400 font-semibold mt-1 block">
                          Due Date: {assignment.dueDate}
                        </span>
                      </div>
                      <span className="text-[9px] bg-gold/10 border border-gold/20 text-gold py-0.5 px-2 rounded uppercase font-bold">
                        Pending Submit
                      </span>
                    </div>

                    <p className="text-gray-400 text-xs leading-relaxed bg-black/30 p-3 rounded border border-white/5">
                      {assignment.description}
                    </p>

                    {/* Submit form */}
                    <div className="flex flex-col sm:flex-row gap-3 items-end">
                      <div className="flex-1 w-full">
                        <label className="block text-[8px] font-semibold text-gray-500 uppercase tracking-wider mb-1">Submission URL (e.g. GitHub repo / Google Drive Link)</label>
                        <input
                          type="url"
                          placeholder="https://github.com/username/project"
                          className="w-full bg-black/60 border border-white/10 rounded py-2 px-3 text-xs text-white focus:outline-none focus:border-gold"
                        />
                      </div>
                      <button
                        type="button"
                        className="bg-gold hover:bg-gold/90 text-black font-semibold py-2 px-4 rounded text-xs uppercase tracking-wider whitespace-nowrap"
                        onClick={() => alert('Mock submission processed! In a live portal, this submits the GitHub repository directly to mentors for review.')}
                      >
                        Submit Assignment
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
