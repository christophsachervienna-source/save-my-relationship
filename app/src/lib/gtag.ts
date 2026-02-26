// Google Ads conversion tracking via gtag.js
// Loaded dynamically after cookie consent for "marketing" category

const GA_MEASUREMENT_ID = "AW-XXXXXXXXXX"; // Replace with actual Google Ads ID

let gtagLoaded = false;

export function loadGtag() {
  if (gtagLoaded || typeof window === "undefined") return;
  gtagLoaded = true;

  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });
}

export function trackConversion(conversionLabel: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "conversion", {
    send_to: `${GA_MEASUREMENT_ID}/${conversionLabel}`,
  });
}

// Conversion labels — replace with actual values from Google Ads
export const CONVERSIONS = {
  assessment_completed: "REPLACE_WITH_LABEL", // Lead: completed Beziehungsanalyse
  booking_submitted: "REPLACE_WITH_LABEL", // Qualified lead: booked a call
} as const;

// Type declarations for window globals
declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}
