// Google Analytics 4 and Google Ads share one Google tag. It only loads on the
// live site (SITE_LIVE=true), so previews and local testing don't add fake
// visits or conversions.
export const GA_ID = "G-6KKXFCD1V6";
export const ADS_ID = "AW-16832623581";
// Google Ads conversion action "Instant estimate submitted".
const ADS_ESTIMATE_LABEL = "T1kZCNTarccdEN3ntdo-";

type Gtag = (...args: unknown[]) => void;

// Sends an event to Google Analytics if the tag is on the page.
export function gaEvent(name: string, params: Record<string, string | number> = {}) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}

// Counts an instant-estimate submission as a Google Ads conversion. Email and
// phone go along as enhanced-conversion data: the Google tag hashes them in the
// browser before sending, and Google uses them only to match the lead to an ad
// click.
export function adsEstimateConversion(email: string, phone: string) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!gtag) return;
  const digits = phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  gtag("set", "user_data", { email: email.trim().toLowerCase(), ...(digits.length === 10 ? { phone_number: `+1${digits}` } : {}) });
  gtag("event", "conversion", { send_to: `${ADS_ID}/${ADS_ESTIMATE_LABEL}` });
}
