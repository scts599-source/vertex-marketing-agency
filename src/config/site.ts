/**
 * Launch configuration — replace these values or provide the matching Vite env vars.
 * No company contact details, client names or performance figures are invented here.
 */
const env = import.meta.env;

export const assetUrl = (path: string) => `${env.BASE_URL}${path}`;

export const siteConfig = {
  name: "Vertex Group",
  legalName: env.VITE_LEGAL_ENTITY_NAME || "",
  siteUrl: (env.VITE_SITE_URL || "https://scts599-source.github.io/vertex-marketing-agency").replace(/\/$/, ""),
  city: "Bengaluru, India",
  contactEmail: env.VITE_CONTACT_EMAIL || "marketing@thevertexagency.com",
  applicationsEmail: env.VITE_APPLICATIONS_EMAIL || "",
  privacyEmail: env.VITE_PRIVACY_EMAIL || "",
  phoneNumber: "7676203557",
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  formEndpoint: env.VITE_FORM_ENDPOINT || "",
  applicationEndpoint: env.VITE_APPLICATION_ENDPOINT || env.VITE_FORM_ENDPOINT || "",
  ga4Id: env.VITE_GA4_MEASUREMENT_ID || "",
  gtmId: env.VITE_GTM_CONTAINER_ID || "",
  metaPixelId: env.VITE_META_PIXEL_ID || "",
  budgetRanges: [
    "Under ₹50,000 / month",
    "₹50,000 – ₹1,00,000 / month",
    "₹1,00,000 – ₹3,00,000 / month",
    "₹3,00,000 – ₹5,00,000 / month",
    "₹5,00,000+ / month",
    "Not decided yet",
  ],
  services: [
    "Performance Marketing",
    "Social Media Marketing",
    "Both",
    "Field Marketing / Experiential Marketing",
    "Other",
  ],
  defaultWhatsAppMessage:
    "Hello Vertex Group, I’d like to discuss a growth project for my business.",
};

export const whatsappUrl = siteConfig.whatsappNumber
  ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      siteConfig.defaultWhatsAppMessage,
    )}`
  : "";

export const hasFormDelivery = Boolean(siteConfig.formEndpoint || siteConfig.contactEmail);
export const hasApplicationDelivery = Boolean(
  siteConfig.applicationEndpoint || siteConfig.applicationsEmail,
);

export const navigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/#expertise" },
  { label: "Results", to: "/results" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];
