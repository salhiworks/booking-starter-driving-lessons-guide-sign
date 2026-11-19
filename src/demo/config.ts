import type { DemoConfig } from './engine';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes say where the student is starting from — never a permit or licence number, never medical details.
 */
export const demoConfig: DemoConfig = {
  id: 'driving-lessons-guide-sign',
  preset: sitePreset,
  business: {
    name: 'Slow Lane Driving Lessons',
    timezone: 'America/Los_Angeles',
    email: 'hello@slowlane.example',
    phone: '+1 916-555-0147',
    address: '2900 Folsom Blvd (meeting point: the rear lot), Sacramento, CA 95816',
  },
  ownerEmail: 'owner@slowlane.example',
  referencePrefix: 'SL',
  sampleNotes: [
    'Starting from: I’ve never driven — got my permit last month.',
    'Booking for my daughter Maya (16). She has driven a few times with me in an empty lot.',
    'Starting from: Parking is my weak spot — parallel parking mostly.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Maya Hernandez', email: 'maya.hernandez@example.com', phone: '+1 916 555 0112' },
    { name: 'Jordan Pham', email: 'jordan.pham@example.com', phone: '+1 916 555 0126' },
    { name: 'Elena Rossi', email: 'elena.rossi@example.com', phone: '+1 916 555 0133' },
    { name: 'Samuel Adeyemi', email: 'samuel.adeyemi@example.com', phone: '+1 916 555 0148' },
    { name: 'Grace Lindholm', email: 'grace.lindholm@example.com', phone: '+1 916 555 0150' },
    { name: 'Owen Mitchell', email: 'owen.mitchell@example.com', phone: '+1 916 555 0161' },
    { name: 'Priya Shah', email: 'priya.shah@example.com', phone: '+1 916 555 0174' },
    { name: 'Luis Ortega', email: 'luis.ortega@example.com', phone: '+1 916 555 0187' },
    { name: 'Hana Sato', email: 'hana.sato@example.com', phone: '+1 916 555 0195' },
    { name: 'Callum Reid', email: 'callum.reid@example.com', phone: '+1 916 555 0109' },
  ],
};
