import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { assetUrl, siteConfig, whatsappUrl } from "../config/site";
import { analyticsConfigured, initialiseAnalytics, trackEvent, trackPageView } from "../lib/analytics";
import { Arrow, ButtonLink, Wordmark } from "./ui";

export type SeoData = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  schema?: Record<string, unknown>[];
};

export function Seo({ title, description, path, type = "website", schema = [] }: SeoData) {
  useEffect(() => {
    document.title = title;
    const url = `${siteConfig.siteUrl}${path === "/" ? "" : path}`;
    const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:type"]', "property", "og:type", type);
    setMeta('meta[property="og:image"]', "property", "og:image", new URL(assetUrl("images/vertex-group-banner.jpg"), window.location.origin).toString());
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="robots"]', "name", "robots", path === "/404" ? "noindex, follow" : "index, follow, max-image-preview:large");
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    document.getElementById("route-schema")?.remove();
    const baseSchema = [{
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Vertex Group",
      url: siteConfig.siteUrl,
      description: "A Bengaluru-based group of growth agencies spanning performance marketing, social media marketing and experiential marketing.",
      address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
    }];
    const script = document.createElement("script");
    script.id = "route-schema";
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema.length ? [...baseSchema, ...schema] : baseSchema);
    document.head.appendChild(script);
    trackPageView(path, title);
  }, [title, description, path, type, schema]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const reduced = useReducedMotion();
  const serviceRoutes = [
    { label: "Performance Marketing", to: "/performance-marketing" },
    { label: "Social Media Marketing", to: "/social-media-marketing" },
    { label: "Field Marketing", to: "/field-marketing" },
  ];
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return () => { document.body.style.overflow = ""; };
    const timer = window.setTimeout(() => document.querySelector<HTMLAnchorElement>("#mobile-menu a")?.focus(), 300);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const menu = document.getElementById("mobile-menu");
      const links = Array.from(menu?.querySelectorAll<HTMLElement>("a, button") || []);
      const focusable = [menuButtonRef.current, ...links].filter(Boolean) as HTMLElement[];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${scrolled || open ? "border-white/10 bg-ink/95 backdrop-blur-xl" : "border-transparent bg-transparent"}`}>
      <div className="shell flex h-[76px] items-center justify-between gap-6">
        <Link to="/" aria-label="Vertex Group home" className="relative z-50 shrink-0"><Wordmark /></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          <NavLink to="/" end className={({ isActive }) => `relative py-3 text-[11px] font-medium uppercase tracking-[0.11em] transition-colors after:absolute after:bottom-1 after:left-0 after:h-px after:bg-red after:transition-all ${isActive ? "text-white after:w-full" : "text-white/55 after:w-0 hover:text-white hover:after:w-full"}`}>Home</NavLink>
          <div className="relative" onMouseLeave={() => setServicesOpen(false)}>
            <button ref={servicesButtonRef} type="button" onClick={() => setServicesOpen((current) => !current)} onKeyDown={(event) => event.key === "Escape" && setServicesOpen(false)} aria-expanded={servicesOpen} aria-controls="services-menu" className="relative py-3 text-[11px] font-medium uppercase tracking-[0.11em] text-white/55 transition-colors hover:text-white">
              Services
            </button>
            {servicesOpen && (
              <div id="services-menu" className="absolute left-1/2 top-full w-72 -translate-x-1/2 border border-white/10 bg-ink p-2 shadow-2xl">
                {serviceRoutes.map((item) => <NavLink key={item.to} to={item.to} className={({ isActive }) => `block px-4 py-3 text-sm ${isActive ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"}`} onClick={() => setServicesOpen(false)}>{item.label}</NavLink>)}
              </div>
            )}
          </div>
          <NavLink to="/results" className={({ isActive }) => `relative py-3 text-[11px] font-medium uppercase tracking-[0.11em] transition-colors after:absolute after:bottom-1 after:left-0 after:h-px after:bg-red after:transition-all ${isActive ? "text-white after:w-full" : "text-white/55 after:w-0 hover:text-white hover:after:w-full"}`}>Results</NavLink>
          <NavLink to="/about" className={({ isActive }) => `relative py-3 text-[11px] font-medium uppercase tracking-[0.11em] transition-colors after:absolute after:bottom-1 after:left-0 after:h-px after:bg-red after:transition-all ${isActive ? "text-white after:w-full" : "text-white/55 after:w-0 hover:text-white hover:after:w-full"}`}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `relative py-3 text-[11px] font-medium uppercase tracking-[0.11em] transition-colors after:absolute after:bottom-1 after:left-0 after:h-px after:bg-red after:transition-all ${isActive ? "text-white after:w-full" : "text-white/55 after:w-0 hover:text-white hover:after:w-full"}`}>Contact</NavLink>
        </nav>
        <div className="hidden xl:block"><ButtonLink to="/contact" className="min-h-10 px-4 py-2" event="cta_click">Start a Project</ButtonLink></div>
        <button ref={menuButtonRef} type="button" onClick={() => setOpen(!open)} className="relative z-50 flex h-11 w-11 items-center justify-center border border-white/20 text-white xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"}>
          <span className="relative block h-4 w-5"><span className={`absolute left-0 top-1 h-px w-5 bg-current transition-transform ${open ? "translate-y-1 rotate-45" : ""}`} /><span className={`absolute bottom-1 left-0 h-px w-5 bg-current transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`} /></span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="fixed inset-0 top-0 z-40 flex h-dvh flex-col bg-ink px-6 pb-8 pt-28 text-white xl:hidden" initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center">
              {[
                { label: "Home", to: "/" },
                ...serviceRoutes,
                { label: "Results", to: "/results" },
                { label: "About", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((item, index) => (
                <motion.div key={item.to} initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + index * 0.045 }}>
                  <NavLink to={item.to} end={item.to === "/"} className={({ isActive }) => `flex items-center justify-between border-b border-white/10 py-3 font-display text-[clamp(1.65rem,6vw,3rem)] tracking-[-0.04em] ${isActive ? "text-red" : "text-white"}`}><span>{item.label}</span><span className="text-xs font-normal tracking-normal text-white/25">0{index + 1}</span></NavLink>
                </motion.div>
              ))}
            </nav>
            <ButtonLink to="/contact" className="mt-8 w-full">Start a Project</ButtonLink>
            <p className="mt-5 text-center text-[10px] uppercase tracking-[0.18em] text-white/35">Bengaluru · India</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell py-14 sm:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr]">
          <div>
            <Link to="/" aria-label="Vertex Group home"><Wordmark /></Link>
            <p className="mt-6 max-w-xs text-sm leading-6 text-white/50">Brand strategy, performance and creative connected to the business goals that matter.</p>
            <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">{siteConfig.city}</p>
          </div>
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Expertise</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li><Link className="transition-colors hover:text-white" to="/performance-marketing">Performance Marketing</Link></li>
              <li><Link className="transition-colors hover:text-white" to="/social-media-marketing">Social Media Marketing</Link></li>
              <li><Link className="transition-colors hover:text-white" to="/field-marketing">Field Marketing</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Company</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li><Link className="transition-colors hover:text-white" to="/about">About Vertex</Link></li>
              <li><Link className="transition-colors hover:text-white" to="/results">Results</Link></li>
              <li><Link className="transition-colors hover:text-white" to="/careers">Careers</Link></li>
              <li><Link className="transition-colors hover:text-white" to="/contact">Contact</Link></li>
              <li><Link className="transition-colors hover:text-white" to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className="transition-colors hover:text-white" to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Start a conversation</h2>
            <p className="mt-5 text-sm leading-6 text-white/55">Tell us what needs to move: acquisition, brand attention, or both.</p>
            <Link to="/contact" className="group mt-6 inline-flex items-center gap-4 font-display text-xl text-white">Start a Project <span className="text-red transition-transform group-hover:translate-x-1"><Arrow /></span></Link>
            {siteConfig.contactEmail && <a href={`mailto:${siteConfig.contactEmail}`} className="mt-4 block break-all text-xs text-white/45 hover:text-white">{siteConfig.contactEmail}</a>}
            {siteConfig.phoneNumber && <a href={`tel:+91${siteConfig.phoneNumber}`} className="mt-2 block text-xs text-white/45 hover:text-white">+91 {siteConfig.phoneNumber}</a>}
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[10px] uppercase tracking-[0.12em] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vertex Group. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">{analyticsConfigured() && <button type="button" onClick={() => window.dispatchEvent(new Event("vertex:privacy-settings"))} className="uppercase tracking-[0.12em] underline underline-offset-4 transition-colors hover:text-white/60">Privacy preferences</button>}<p>Clear strategy. Better marketing.</p></div>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppContact() {
  if (!whatsappUrl) return null;
  return <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent("contact", { method: "whatsapp" })} className="fixed bottom-5 right-5 z-40 flex min-h-11 items-center gap-3 border border-white/20 bg-ink px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-2xl transition-transform hover:-translate-y-1 sm:bottom-7 sm:right-7" aria-label="Chat with Vertex Group on WhatsApp"><span className="h-2 w-2 rounded-full bg-[#4ade80]" />WhatsApp</a>;
}

function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!analyticsConfigured()) return;
    const choice = localStorage.getItem("vertex-consent-v1");
    if (choice === "accepted") {
      initialiseAnalytics();
      trackPageView(window.location.pathname, document.title);
    } else if (!choice) setVisible(true);
    const reopen = () => setVisible(true);
    window.addEventListener("vertex:privacy-settings", reopen);
    return () => window.removeEventListener("vertex:privacy-settings", reopen);
  }, []);
  const choose = (accepted: boolean) => {
    const previous = localStorage.getItem("vertex-consent-v1");
    localStorage.setItem("vertex-consent-v1", accepted ? "accepted" : "essential");
    if (accepted) {
      initialiseAnalytics();
      if (previous !== "accepted") trackPageView(window.location.pathname, document.title);
    }
    setVisible(false);
    if (!accepted && previous === "accepted") window.setTimeout(() => window.location.reload(), 100);
  };
  return (
    <AnimatePresence>
      {visible && <motion.aside aria-label="Privacy preferences" className="fixed bottom-5 left-5 right-24 z-40 max-w-md border border-white/15 bg-ink p-5 text-white shadow-2xl sm:bottom-7 sm:left-7 sm:right-auto" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
        <p className="text-xs leading-5 text-white/65">Optional analytics and advertising cookies load only with your consent. Essential site functions do not require them.</p>
        <div className="mt-4 flex gap-4 text-[10px] font-semibold uppercase tracking-[0.12em]"><button onClick={() => choose(true)} className="bg-paper px-4 py-3 text-ink">Accept analytics</button><button onClick={() => choose(false)} className="border border-white/20 px-4 py-3 text-white">Essential only</button></div>
        <Link to="/privacy-policy" onClick={() => setVisible(false)} className="mt-3 inline-block text-[10px] text-white/40 underline">Read privacy policy</Link>
      </motion.aside>}
    </AnimatePresence>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#main-content" className="fixed left-4 top-3 z-[100] -translate-y-20 bg-paper px-4 py-3 text-xs font-semibold text-ink focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppContact />
      <ConsentBanner />
    </div>
  );
}
