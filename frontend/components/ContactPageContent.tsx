'use client';

import React from 'react';
import ContactOverlay from '@/components/ContactOverlay';

export default function ContactPageContent() {
  return (
    <main id="main-content">
      <ContactOverlay standalone={true} />
    </main>
  );
}
