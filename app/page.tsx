import React from 'react';
import LandingPageClient from '@/components/LandingPageClient';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const mentors = await db.mentor.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const batches = await db.batch.findMany({
    where: { isActive: true },
    orderBy: { startDate: 'asc' }
  });

  // Map to simple JSON structures to avoid serializing complex Date types to client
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
    <LandingPageClient 
      initialMentors={serializedMentors} 
      initialBatches={serializedBatches} 
    />
  );
}