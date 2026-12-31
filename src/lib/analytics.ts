import { siteConfig } from "../config/site";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let initialised = false;

function addScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function analyticsConfigured() {
  return Boolean(siteConfig.ga4Id || siteConfig.gtmId || siteConfig.metaPixelId);
}

export function initialiseAnalytics() {
  if (initialised || !analyticsConfigured()) return;
  initialised = true;
  window.dataLayer = window.dataLayer || [];

  if (siteConfig.gtmId) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript(
      "vertex-gtm",
      `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(siteConfig.gtmId)}`,
    );
  }

  if (siteConfig.ga4Id) {
    window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer?.push(args as unknown as Record<string, unknown>));
    window.gtag("js", new Date());
    window.gtag("config", siteConfig.ga4Id, { send_page_view: false, anonymize_ip: true });
    addScript(
      "vertex-ga4",
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(siteConfig.ga4Id)}`,
    );
  }

  if (siteConfig.metaPixelId) {
    const fbq = function (...args: unknown[]) {
      const queueFn = fbq as typeof fbq & { queue?: unknown[]; loaded?: boolean; push?: (...a: unknown[]) => void };
      if (queueFn.callMethod) queueFn.callMethod(...args);
      else queueFn.queue?.push(args);
    } as ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    addScript("vertex-meta-pixel", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", siteConfig.metaPixelId);
  }
}

export function trackPageView(path: string, title: string) {
  if (!initialised) return;
  window.gtag?.("event", "page_view", {
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });
  window.dataLayer?.push({ event: "virtual_page_view", page_path: path, page_title: title });
  window.fbq?.("track", "PageView");
}

export function trackEvent(name: string, parameters: Record<string, string | number> = {}) {
  if (!initialised) return;
  window.gtag?.("event", name, parameters);
  window.dataLayer?.push({ event: name, ...parameters });
  if (name === "generate_lead") window.fbq?.("track", "Lead", parameters);
  if (name === "contact") window.fbq?.("track", "Contact", parameters);
}
