'use client';

import React from 'react';
import DynamicIslandNav from '@/components/DynamicIslandNav';
import ContactOverlay from '@/components/ContactOverlay';

export default function ContactPageContent() {
  return (
    <>
      <DynamicIslandNav />
      <main id="main-content">
        <ContactOverlay standalone={true} />
      </main>
    </>
  );
}
