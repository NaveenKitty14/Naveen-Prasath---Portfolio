/**
 * Public Portfolio CMS Sync Configuration
 * Safe for static hosting: contains ONLY public read-only endpoint settings.
 */
export const DEFAULT_CMS_CONFIG = {
  provider: 'none',
  firebaseDbUrl: '',
  supabaseUrl: '',
  supabaseAnonKey: '',
  supabaseTable: 'portfolio_cms',
  supabaseRowId: 'main',
  jsonUrl: `${import.meta.env.BASE_URL}data.json`
};
