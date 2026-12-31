import { motion, useReducedMotion } from "framer-motion";
import { assetUrl } from "../config/site";
import { ButtonLink, Eyebrow } from "./ui";

export function HomeHero() {
  const reduced = useReducedMotion();
  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-ink text-white">
      <img src={assetUrl("images/vertex-group-banner.jpg")} alt="" className="absolute inset-0 hidden h-full w-full object-contain object-center lg:block" fetchPriority="high" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_70%,rgba(37,99,235,0.13),transparent_42%),radial-gradient(ellipse_at_5%_95%,rgba(239,68,68,0.1),transparent_38%)] lg:hidden" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/35" />
      <div className="shell relative z-10 py-32 sm:py-36">
        <motion.div className="max-w-3xl" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Eyebrow light>Growth marketing · Bengaluru</Eyebrow>
          <h1 className="max-w-3xl font-display text-[clamp(3.1rem,8.2vw,7rem)] font-medium leading-[0.94] tracking-[-0.06em]">Make your next stage of growth <span className="text-red">clearer.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">We connect brand positioning, paid acquisition and creative around one business goal—so you can make better marketing decisions with confidence.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact?intent=growth-conversation" event="cta_click">Talk Through Your Growth Plan</ButtonLink>
            <ButtonLink to="/#expertise" variant="outline">Explore Our Approach</ButtonLink>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/55 sm:gap-x-7">
            <span>Clear scope</span><span>Honest reporting</span><span>No inflated promises</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const processSteps = [
  { name: "Discover", number: "01", line: "Find the real growth question.", copy: "We clarify the business objective, customer, current journey and what can be measured before recommending activity." },
  { name: "Strategise", number: "02", line: "Make every choice earn its place.", copy: "We choose channels, messages, creative territories and budgets around the objective—not around a preset package." },
  { name: "Execute", number: "03", line: "Move from thinking to market.", copy: "Campaigns and content go live with tracking, responsibilities and feedback loops established from the outset." },
  { name: "Optimise", number: "04", line: "Turn evidence into the next move.", copy: "We read performance in business terms and refine targeting, creative, journeys and next actions as evidence develops." },
];

export function ProcessScene() {
  return (
    <section className="bg-[#eceef2] py-20 sm:py-28 lg:py-32" aria-label="Our four-step process">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div><Eyebrow>How we work</Eyebrow><h2 className="max-w-xl font-display text-[clamp(2.5rem,5vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.05em]">A clear route from business question to next move.</h2></div>
          <p className="max-w-xl text-base leading-7 text-ink/60 lg:justify-self-end">No preset package or channel for its own sake. We start with what your business needs, then make the work and the measures fit.</p>
        </div>
        <div className="mt-12 grid border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => <article className="flex min-h-64 flex-col border-b border-r border-ink/15 bg-paper p-6 sm:p-7" key={step.name}>
            <span className="text-[10px] font-semibold tracking-[0.16em] text-red">{step.number}</span>
            <h3 className="mt-8 font-display text-2xl font-medium tracking-[-0.03em]">{step.name}</h3>
            <p className="mt-3 font-display text-lg leading-snug text-ink/80">{step.line}</p>
            <p className="mt-auto pt-5 text-sm leading-6 text-ink/55">{step.copy}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
