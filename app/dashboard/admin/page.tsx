import React from 'react';
import { redirect } from 'next/navigation';
import { getAuthUser } from '@/lib/auth';
import { db } from '@/lib/db';
import AdminDashboardClient from '@/components/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const user = await getAuthUser();

  // Redirect if not logged in or not admin
  if (!user) {
    redirect('/login');
  }

  if (user.role !== 'ADMIN') {
    redirect('/dashboard/student');
  }

  // Query database records
  const admissions = await db.admission.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const registrations = await db.registration.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const mentors = await db.mentor.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const batches = await db.batch.findMany({
    orderBy: { startDate: 'asc' }
  });

  // Serialize to simple JSON objects to pass safely to Client Component
  const serializedAdmissions = admissions.map(a => ({
    id: a.id,
    fullName: a.fullName,
    email: a.email,
    mobile: a.mobile,
    preferredCourse: a.preferredCourse,
    qualification: a.qualification,
    percentage: a.percentage,
    status: a.status,
    createdAt: a.createdAt.toISOString()
  }));

  const serializedRegistrations = registrations.map(r => ({
    id: r.id,
    studentName: r.studentName,
    email: r.email,
    mobile: r.mobile,
    course: r.course,
    registrationId: r.registrationId,
    paymentId: r.paymentId,
    amount: r.amount,
    createdAt: r.createdAt.toISOString()
  }));

  const serializedMentors = mentors.map(m => ({
    id: m.id,
    name: m.name,
    role: m.role,
    experience: m.experience,
    currentCompany: m.currentCompany,
    previousCompanies: m.previousCompanies,
    image: m.image,
    linkedinUrl: m.linkedinUrl
  }));

  const serializedBatches = batches.map(b => ({
    id: b.id,
    name: b.name,
    course: b.course,
    startDate: b.startDate,
    seatLimit: b.seatLimit,
    seatsAvailable: b.seatsAvailable
  }));

  return (
    <AdminDashboardClient
      admissions={serializedAdmissions}
      registrations={serializedRegistrations}
      mentors={serializedMentors}
      batches={serializedBatches}
    />
  );
}