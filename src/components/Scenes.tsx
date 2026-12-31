import { motion, useReducedMotion } from "framer-motion";
import { assetUrl } from "../config/site";
import { ButtonLink, Eyebrow } from "./ui";

export function HomeHero() {
  const reduced = useReducedMotion();
  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_70%,rgba(37,99,244,0.10),transparent_38%)]" />
      <div className="shell relative z-10 grid items-center gap-10 py-28 sm:py-32 lg:grid-cols-[1.08fr_.92fr] lg:py-36">
        <motion.div className="max-w-3xl" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Eyebrow light>PERFORMANCE MARKETING · SOCIAL MEDIA · FIELD MARKETING · BENGALURU</Eyebrow>
          <h1 className="max-w-3xl font-display text-[clamp(3.1rem,7.5vw,6.8rem)] font-medium leading-[0.94] tracking-[-0.06em]">We turn marketing into measurable <span className="text-red">business growth.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">From strategic positioning and high-impact creatives to performance campaigns, we build marketing systems designed to attract customers and drive measurable results.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact?intent=growth-conversation" event="cta_click">LET’S GROW YOUR BUSINESS</ButtonLink>
            <ButtonLink to="/#expertise" variant="outline">EXPLORE OUR SERVICES</ButtonLink>
          </div>
        </motion.div>
        <motion.div className="relative mx-auto hidden aspect-[4/5] w-full max-w-lg overflow-hidden border border-white/10 lg:block" initial={reduced ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15, duration: 0.8 }}>
          <img src={assetUrl("images/vertex-group-banner.jpg")} alt="Vertex Group marketing strategy and brand identity composition" className="h-full w-full object-cover object-center" fetchPriority="high" />
          <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 border-t border-white/15 bg-ink/85 text-[9px] uppercase tracking-[0.14em] text-white/60 backdrop-blur">
            <div className="border-r border-white/10 px-4 py-5">Position</div>
            <div className="border-r border-white/10 px-4 py-5">Create</div>
            <div className="px-4 py-5 text-red">Optimise</div>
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
