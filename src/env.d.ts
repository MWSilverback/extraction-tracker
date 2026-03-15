/// <reference types="typescript" />

// Minimal typing for Vite-style environment variables so TypeScript
// understands import.meta.env in the frontend.

interface ImportMetaEnv {
  readonly VITE_ANTHROPIC_API_KEY: string;
  readonly [key: string]: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

