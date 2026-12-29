/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_LOGO_URL?: string
  readonly VITE_FORM_ENDPOINT?: string
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_CONTACT_PHONE?: string
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_FACEBOOK_URL?: string
  readonly VITE_YOUTUBE_URL?: string
  readonly VITE_INSTAGRAM_URL?: string
  readonly VITE_TIKTOK_URL?: string
  readonly VITE_MAPS_EMBED_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
