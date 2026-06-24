'use client';

import React, { Suspense } from 'react';
import SuccessDetails from './SuccessDetails';

export default function ApplySuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white font-luxury text-sm">
        Loading Success Details...
      </div>
    }>
      <SuccessDetails />
    </Suspense>
  );
}