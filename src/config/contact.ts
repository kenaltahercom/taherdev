/**
 * Konfigurasi kontak resmi terpusat untuk Kenaltaher (Taher Daeng Matora).
 * Seluruh komponen, tombol CTA, section kontak, dan footer menggunakan konfigurasi ini.
 */
export const contactConfig = {
  whatsappNumber: "6285167410202",
  whatsappDisplay: "0851-6741-0202",
  whatsappUrl: "https://wa.me/6285167410202",
  githubUrl: "https://github.com/kenaltahercom",
  instagramUrl: "https://www.instagram.com/taherdev?fqnt=czQ4cGN4Z2EydmNu",
  tiktokUrl: "https://www.tiktok.com/@kenaltaher?_r=1&_t=ZS-9BVsQ6hGmMH",
  email: "taherdaeng386@gmail.com",
  emailUrl: "mailto:taherdaeng386@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/kenaltaher-b074a5445?utm_source=share_via&utm_content=profile&utm_medium=member_android",
} as const;

export type ContactConfig = typeof contactConfig;

/**
 * Helper untuk menyusun URL WhatsApp dengan pesan pembuka / ringkasan proyek.
 */
export function getWhatsAppUrl(message?: string): string {
  if (!message) return contactConfig.whatsappUrl;
  return `${contactConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
