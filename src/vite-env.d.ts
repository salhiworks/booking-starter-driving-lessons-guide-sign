/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** True only in a Live Demo build (`vite --mode demo`). */
declare const __BOOKING_DEMO__: boolean;

/** Overpass's fontsource packages ship no type declaration for their CSS entry. */
declare module '@fontsource-variable/overpass';
declare module '@fontsource-variable/overpass-mono';
