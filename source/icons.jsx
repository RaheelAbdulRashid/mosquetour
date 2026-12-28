import React from 'react';

/* ---------------- Icons ---------------- */
export const Icon = {
  Clock: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...p}>
      <circle cx="12" cy="12" r="9.2"/><path d="M12 7v5l3 2"/>
    </svg>
  ),
  Users: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...p}>
      <circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.4"/>
      <path d="M3.5 18c.5-2.5 2.7-4 5.5-4s5 1.5 5.5 4"/>
      <path d="M15 17c.4-1.7 1.7-2.8 3.5-2.8 1.6 0 2.5.8 2.8 1.8"/>
    </svg>
  ),
  Globe: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...p}>
      <circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9z"/>
    </svg>
  ),
  Star: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" {...p}>
      <path d="M12 3l2 5.5h5.7l-4.6 3.6 1.8 5.6L12 14.7 7.1 17.7 9 12.1 4.3 8.5H10z"/>
    </svg>
  ),
  Play: (p) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M6 4l14 8-14 8z"/>
    </svg>
  ),
  Menu: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...p}>
      <path d="M4 8h16M4 16h16"/>
    </svg>
  ),
  Arrow: (p) => (
    <svg width="20" height="12" viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...p}>
      <path d="M2 7h20M17 2l5 5-5 5"/>
    </svg>
  ),
  Close: (p) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...p}>
      <path d="M6 6l12 12M6 18L18 6"/>
    </svg>
  ),
  Check: (p) => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...p}>
      <path d="M5 12l4.5 4.5L19 7"/>
    </svg>
  ),
  /* feature icons – simple line iconography */
  Mosque: (p) => (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M24 6v3M22 9h4"/>
      <path d="M14 22c0-5.5 4.5-10 10-10s10 4.5 10 10"/>
      <path d="M11 22h26v18H11z"/>
      <path d="M11 40h26"/>
      <path d="M7 28v12h4V28a2 2 0 014 0v12"/>
      <path d="M41 28v12h-4V28a2 2 0 00-4 0v12"/>
      <path d="M21 40v-8a3 3 0 016 0v8"/>
    </svg>
  ),
  Book: (p) => (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M24 14v26"/>
      <path d="M24 14c-3-2-7-3-11-3v26c4 0 8 1 11 3"/>
      <path d="M24 14c3-2 7-3 11-3v26c-4 0-8 1-11 3"/>
      <path d="M8 11v26h32V11"/>
    </svg>
  ),
  Chat: (p) => (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M9 13a3 3 0 013-3h18a3 3 0 013 3v12a3 3 0 01-3 3H20l-7 6v-6h-1a3 3 0 01-3-3z"/>
      <path d="M27 22a3 3 0 013-3h6a3 3 0 013 3v6a3 3 0 01-3 3h-1v4l-5-4h-3"/>
    </svg>
  ),
  Books: (p) => (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <rect x="11" y="9" width="9" height="30" rx="1"/>
      <rect x="22" y="9" width="9" height="30" rx="1"/>
      <path d="M33 11l5 28 -8 1.5 -5 -28z"/>
      <path d="M14 16h3M14 22h3M25 16h3M25 22h3"/>
    </svg>
  ),
  Coffee: (p) => (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M11 17h22v12a8 8 0 01-8 8h-6a8 8 0 01-8-8z"/>
      <path d="M33 21h3a4 4 0 010 8h-3"/>
      <path d="M16 12c0-1 1-2 1-3M22 12c0-1 1-2 1-3M28 12c0-1 1-2 1-3"/>
      <path d="M8 40h28"/>
    </svg>
  ),
  Gift: (p) => (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M8 20h32v6H8z"/>
      <path d="M11 26h26v14H11z"/>
      <path d="M24 20v20"/>
      <path d="M24 20c-3 0-7-1-7-4s3-4 5-3 2 4 2 7z"/>
      <path d="M24 20c3 0 7-1 7-4s-3-4-5-3-2 4-2 7z"/>
    </svg>
  ),
  /* Steaming cup — used for Qahwa */
  CoffeeCup: (p) => (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M11 19h22v12a8 8 0 01-8 8h-6a8 8 0 01-8-8z"/>
      <path d="M33 23h3a4 4 0 010 8h-3"/>
      <path d="M8 41h28"/>
      <path d="M17 14c0-1.5 1-2 1-3.5M22 14c0-1.5 1-2 1-3.5M27 14c0-1.5 1-2 1-3.5"/>
    </svg>
  ),
  /* Palm tree — used for Dates */
  Palm: (p) => (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M24 18v22"/>
      <path d="M24 18c-1 4-3 7-7 8 1-4 3-7 7-8z"/>
      <path d="M24 18c1 4 3 7 7 8-1-4-3-7-7-8z"/>
      <path d="M24 18c-3-2-7-2-10 0 3 1 7 1 10 0z"/>
      <path d="M24 18c3-2 7-2 10 0-3 1-7 1-10 0z"/>
      <path d="M24 18c0-3 1-6 3-8-2 1-3 4-3 8z"/>
      <path d="M24 18c0-3-1-6-3-8 2 1 3 4 3 8z"/>
      <circle cx="24" cy="18" r="1.3" fill="currentColor"/>
      <path d="M19 40h10"/>
    </svg>
  ),
  /* register benefit icons */
  GroupSmall: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" {...p}>
      <circle cx="9" cy="10" r="3"/>
      <circle cx="16.5" cy="10.5" r="2.2"/>
      <path d="M3 19c.4-2.8 2.8-4.5 6-4.5s5.6 1.7 6 4.5"/>
      <path d="M14.5 18c.4-1.6 1.8-2.6 3.5-2.6 1.7 0 2.7.6 3 1.6"/>
    </svg>
  ),
  Headset: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M4 14v-2a8 8 0 0116 0v2"/>
      <path d="M4 14h3v5H4z"/>
      <path d="M17 14h3v5h-3z"/>
      <path d="M20 19c0 1.5-2 3-5 3"/>
    </svg>
  ),
  Phone: (p) => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 006 6L15 14l5 2v3a2 2 0 01-2 2A15 15 0 014 7a2 2 0 011-3z"/>
    </svg>
  ),
  Shield: (p) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z"/>
      <path d="M9 12l2 2 4-4"/>
    </svg>
  ),
  MosqueSmall: (p) => (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M24 6v3M22.5 9h3"/>
      <path d="M14 22c0-5.5 4.5-10 10-10s10 4.5 10 10"/>
      <path d="M11 22h26v18H11z"/>
      <path d="M21 40v-8a3 3 0 016 0v8"/>
      <path d="M11 40h26"/>
      <path d="M9 28v12M39 28v12"/>
    </svg>
  ),
  Plus: (p) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" {...p}>
      <path d="M12 5v14M5 12h14"/>
    </svg>
  ),
  Minus: (p) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" {...p}>
      <path d="M5 12h14"/>
    </svg>
  ),
  ChevronDown: (p) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M6 9l6 6 6-6"/>
    </svg>
  ),
  Calendar: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...p}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/>
      <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>
    </svg>
  ),
  CoffeeSmall: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" {...p}>
      <path d="M4 9h14v6a5 5 0 01-5 5H9a5 5 0 01-5-5z"/>
      <path d="M18 12h2a2.5 2.5 0 010 5h-2"/>
      <path d="M7 6c0-1 1-1.5 1-2.5M11 6c0-1 1-1.5 1-2.5M15 6c0-1 1-1.5 1-2.5"/>
    </svg>
  ),
  Diamond: (p) => (
    <svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M5 0l5 5-5 5L0 5z"/>
    </svg>
  ),
  Pin: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M12 21s-7-6.2-7-11.2A7 7 0 0112 3a7 7 0 017 6.800C19 14.800 12 21 12 21z"/><circle cx="12" cy="10" r="2.500"/>
    </svg>
  ),
  Shirt: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M8.500 4L3 7l2 4.500 2.500-1V20h9v-9.500l2.500 1L21 7l-5.500-3c-.6 1.500-1.900 2.300-3.500 2.300S9.100 5.500 8.500 4z"/>
    </svg>
  ),
  Image: (p) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" {...p}>
      <rect x="3.500" y="5" width="17" height="14" rx="1.500"/><circle cx="8.800" cy="9.800" r="1.500"/><path d="M4 17l5-4 3.500 2.500L16 12l4.500 4"/>
    </svg>
  ),
  /* Brand mark: simple mosque arch + dome */
  BrandMark: (p) => (
    <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M24 6v3M22.5 9h3"/>
      <path d="M14 24c0-5.5 4.5-10 10-10s10 4.5 10 10"/>
      <path d="M11 24h26v17H11z"/>
      <path d="M21 41V30a3 3 0 016 0v11"/>
      <path d="M11 41h26"/>
      <path d="M9 28v13M39 28v13"/>
    </svg>
  ),
};


