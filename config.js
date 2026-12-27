// MIXORA settings. Leave values empty to run in demo mode.
// Backend (from Supabase -> Project Settings -> API). Use ONLY the Project URL and the public key
// (anon / publishable). NEVER paste the service_role / secret key here.
window.MX_CONFIG = {
  SUPABASE_URL: "https://rfkpefsxikzracbrefqq.supabase.co",
  SUPABASE_KEY: "sb_publishable_oNXb9Sz4HmVWDUlf7957Mw_6f5QW3GQ",

  // Payments (used only after you run schema-payments.sql):
  // WhatsApp number that receives payment receipts, e.g. "+9627XXXXXXXX"
  PAY_WHATSAPP: "",
  // Payment instructions shown to the buyer, per language (fallback: en, then ar)
  PAY_NOTE: {
    ar: "",
    en: "",
    fr: ""
  }
};
