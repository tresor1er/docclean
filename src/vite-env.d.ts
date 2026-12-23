/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PAYMENT_LINK_STUDENT?: string;
  readonly VITE_PAYMENT_LINK_PRO?: string;
  readonly VITE_PRO_CODES?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
