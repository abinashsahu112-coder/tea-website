'use client';

import React, { Suspense } from 'react';
import ApplyForm from './ApplyForm';

export default function ApplyPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white font-luxury text-sm">
        Loading Admission Portal...
      </div>
    }>
      <ApplyForm />
    </Suspense>
  );
}