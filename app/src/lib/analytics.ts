import { trackConversion, CONVERSIONS } from "./gtag";

export function trackEvent(name: string, data?: Record<string, string>) {
  // Vercel Analytics
  if (typeof window !== "undefined" && (window as any).va) {
    (window as any).va("event", { name, data });
  }

  // Google Ads conversions (only fires if gtag is loaded via consent)
  if (name === "assessment_completed") {
    trackConversion(CONVERSIONS.assessment_completed);
  } else if (name === "booking_submitted") {
    trackConversion(CONVERSIONS.booking_submitted);
  } else if (name === "cta_whatsapp") {
    trackConversion(CONVERSIONS.whatsapp_contact);
  }
}
