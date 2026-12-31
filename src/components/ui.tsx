import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { assetUrl } from "../config/site";
import { trackEvent } from "../lib/analytics";

export function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-4 w-4 ${direction === "down" ? "rotate-90" : ""}`} fill="none">
      <path d="M3 10h13M11.5 4.5 17 10l-5.5 5.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="relative block h-11 w-28 overflow-hidden sm:h-12 sm:w-32">
      <img src={assetUrl("images/vertex-group-logo.jpg")} alt="" className="absolute left-1/2 top-1/2 h-[180%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2" />
    </span>
  );
}

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: "red" | "light" | "dark" | "outline" | "blue";
  className?: string;
  event?: string;
};

export function ButtonLink({ to, children, variant = "red", className = "", event }: ButtonLinkProps) {
  const styles = {
    red: "bg-red text-white border-red hover:bg-[#d93636] hover:border-[#d93636]",
    blue: "bg-blue text-white border-blue hover:bg-[#1d4fc4]",
    light: "bg-paper text-ink border-paper hover:bg-white",
    dark: "bg-ink text-white border-ink hover:bg-[#252b39]",
    outline: "bg-transparent text-current border-current/30 hover:border-current hover:bg-current/5",
  };
  const isExternal = /^(https?:|mailto:|tel:)/.test(to);
  const classes = `group inline-flex min-h-12 items-center justify-center gap-5 border px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 sm:px-6 ${styles[variant]} ${className}`;
  const content = <>{children}<span className="transition-transform duration-300 group-hover:translate-x-1"><Arrow /></span></>;
  if (isExternal) {
    return <a href={to} target={to.startsWith("http") ? "_blank" : undefined} rel={to.startsWith("http") ? "noreferrer" : undefined} className={classes} onClick={() => event && trackEvent(event, { label: String(children) })}>{content}</a>;
  }
  return <Link to={to} className={classes} onClick={() => event && trackEvent(event, { label: String(children) })}>{content}</Link>;
}

export function TextLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] ${className}`}>
      <span className="border-b border-current/30 pb-1 transition-colors group-hover:border-current">{children}</span>
      <span className="transition-transform group-hover:translate-x-1"><Arrow /></span>
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] ${light ? "text-white/55" : "text-ink/50"}`}>
      <span className="h-px w-7 bg-red" />
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, copy, light = false, className = "" }: {
  eyebrow: string;
  title: ReactNode;
  copy?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`max-w-4xl font-display text-[clamp(2.2rem,5vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.045em] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {copy && <p className={`mt-6 max-w-2xl text-base leading-7 sm:text-lg ${light ? "text-white/60" : "text-ink/60"}`}>{copy}</p>}
    </Reveal>
  );
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 48, clipPath: "inset(0 0 18% 0)" }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function PageHero({ eyebrow, title, copy, primary, secondary, children }: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
  children?: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-ink pb-16 pt-32 text-white sm:pb-20 sm:pt-36 lg:flex lg:min-h-[68vh] lg:items-center">
      <img src={assetUrl("images/vertex-group-banner.jpg")} alt="" className="absolute inset-0 hidden h-full w-full object-cover object-[68%_center] opacity-20 lg:block" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.12),transparent_55%)] lg:hidden" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/45" />
      <div className={`shell relative z-10 grid w-full items-center gap-10 ${children ? "lg:grid-cols-[1.15fr_.85fr]" : ""}`}>
        <div className={children ? "" : "max-w-5xl"}>
          <motion.div initial={reduced ? false : { opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <Eyebrow light>{eyebrow}</Eyebrow>
          </motion.div>
          <h1 className="max-w-5xl font-display text-[clamp(2.75rem,7vw,6.5rem)] font-medium leading-[0.94] tracking-[-0.055em]">
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" initial={reduced ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>{title}</motion.span>
            </span>
          </h1>
          <motion.p className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg" initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>{copy}</motion.p>
          {(primary || secondary) && (
            <motion.div className="mt-9 flex flex-col gap-3 sm:flex-row" initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
              {primary && <ButtonLink to={primary.to} event="cta_click">{primary.label}</ButtonLink>}
              {secondary && <ButtonLink to={secondary.to} variant="outline" event="cta_click">{secondary.label}</ButtonLink>}
            </motion.div>
          )}
        </div>
        {children && <motion.div initial={reduced ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>}
      </div>
    </section>
  );
}

export function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-ink/15">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div className="border-b border-ink/15" key={item.question}>
            <h3>
              <button className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-medium tracking-tight sm:text-2xl" onClick={() => setOpen(expanded ? null : index)} aria-expanded={expanded} aria-controls={`faq-panel-${index}`}>
                <span>{item.question}</span>
                <span aria-hidden="true" className={`relative h-5 w-5 shrink-0 transition-transform duration-300 ${expanded ? "rotate-45" : ""}`}><span className="absolute left-0 top-1/2 h-px w-5 bg-current" /><span className="absolute left-1/2 top-0 h-5 w-px bg-current" /></span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded && <motion.div id={`faq-panel-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden"><p className="max-w-3xl pb-7 pr-10 text-base leading-7 text-ink/60">{item.answer}</p></motion.div>}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function ConceptCard({ image, title, discipline, summary, deliverables, index }: {
  image: string;
  title: string;
  discipline: string;
  summary: string;
  deliverables: string[];
  index: string;
}) {
  return (
    <article className="group border-t border-ink/20 pt-4">
      <div className="mb-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em]">
        <span className="text-red">Concept project — not client work</span><span className="text-ink/35">{index}</span>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <img src={image} alt={`${title} concept art direction`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
      </div>
      <div className="pt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">{discipline}</p>
        <h3 className="mt-2 font-display text-3xl font-medium tracking-[-0.035em]">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-ink/60">{summary}</p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink/50">{deliverables.map((item) => <li key={item} className="before:mr-2 before:text-red before:content-['—']">{item}</li>)}</ul>
      </div>
    </article>
  );
}

export function FinalCta({ eyebrow = "Your next stage", title, copy, button = "Start a Project", to = "/contact" }: {
  eyebrow?: string;
  title: ReactNode;
  copy?: string;
  button?: string;
  to?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute -right-24 -top-40 h-96 w-96 rounded-full bg-blue/15 blur-[100px]" />
      <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-red/15 blur-[100px]" />
      <div className="shell relative py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">{eyebrow}</p>
          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div><h2 className="max-w-5xl font-display text-[clamp(2.8rem,6.5vw,6.6rem)] font-medium leading-[0.93] tracking-[-0.055em]">{title}</h2>{copy && <p className="mt-6 max-w-xl text-base leading-7 text-white/65">{copy}</p>}</div>
            <ButtonLink to={to} variant="red" className="w-full sm:w-auto" event="cta_click">{button}</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
