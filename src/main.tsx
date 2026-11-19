import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Overpass (variable, 100–900, with italics): headings, reading text and every figure — the open-source
// heir of the US road-sign lettering. Overpass Mono: the small labels (exit tabs, kinds, captions).
import '@fontsource-variable/overpass';
import '@fontsource-variable/overpass-mono';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import './styles/booking.css';
import { App } from './App';
import { engine } from './lib/engine';
import type { DemoEngine } from './demo/engine';

if (__BOOKING_DEMO__) void import('./demo/engine/DemoBar').then((m) => m.mountDemoBar(engine as DemoEngine, 'site'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
