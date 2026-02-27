// Google Ads conversion tracking via gtag.js
// Uses Google Consent Mode v2: tag loads always, data collection respects consent

const GA_MEASUREMENT_ID = "AW-691320868";

let gtagLoaded = false;

export function loadGtag() {
  if (gtagLoaded || typeof window === "undefined") return;
  gtagLoaded = true;

  // Set consent defaults BEFORE loading the tag
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };

  // Default: deny all until user consents (GDPR-compliant)
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    wait_for_update: 500,
  });

  // Load the gtag.js script
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });
}

export function grantConsent() {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("consent", "update", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });
}

export function trackConversion(conversionLabel: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "conversion", {
    send_to: `${GA_MEASUREMENT_ID}/${conversionLabel}`,
  });
}

// Conversion labels — replace with actual values from Google Ads
export const CONVERSIONS = {
  assessment_completed: "vwuNCOnhw_8bEKTw0skC", // Lead: completed Beziehungsanalyse
  booking_submitted: "g845CISk5f8bEKTw0skC", // Qualified lead: booked a call
  whatsapp_contact: "Bdw-CIek5f8bEKTw0skC", // Contact: WhatsApp click
} as const;

// Type declarations for window globals
declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}
