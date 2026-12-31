import { motion, useReducedMotion } from "framer-motion";
import { assetUrl } from "../config/site";
import { ButtonLink, Eyebrow } from "./ui";

export function HomeHero() {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-red/10 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_55%,rgba(255,255,255,0.025)_55.1%,transparent_55.3%)]" />
      <div className="shell relative z-10 grid items-center gap-8 pb-12 pt-28 sm:gap-10 sm:pb-16 sm:pt-32 lg:min-h-[calc(100svh-76px)] lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:py-20">
        <motion.div className="max-w-3xl" initial={reduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <Eyebrow light>Performance marketing · Social media · Field marketing · Bengaluru</Eyebrow>
          <h1 className="max-w-[13ch] font-display text-[clamp(2.5rem,5.4vw,5.6rem)] font-medium leading-[0.96] tracking-[-0.055em]">
            We turn marketing into measurable <span className="text-red">business growth.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/70 sm:mt-6 sm:text-base sm:leading-7">
            From strategic positioning and high-impact creatives to performance campaigns, we build marketing systems designed to attract customers and drive measurable results.
          </p>
          <motion.div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6 }}>
            <ButtonLink to="/contact?intent=growth-conversation" className="w-full sm:w-auto" event="cta_click">Let’s grow your business</ButtonLink>
            <ButtonLink to="/#expertise" className="w-full sm:w-auto" variant="outline">Explore our services</ButtonLink>
          </motion.div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45 sm:mt-8">
            <span>Clear strategy</span><span>Thoughtful creative</span><span>Honest measurement</span>
          </div>
        </motion.div>
        <motion.div
          className="group relative mx-auto aspect-[16/10] w-full max-w-2xl overflow-hidden border border-white/10 bg-[#1a1e27] sm:aspect-[16/9] lg:aspect-[4/3] lg:max-h-[min(62vh,560px)]"
          initial={reduced ? false : { opacity: 0, scale: 0.97, x: 20 }}
          animate={reduced ? undefined : { opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.img
            src={assetUrl("images/social-production.jpg")}
            alt="A creator preparing camera lighting for a content shoot"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
            fetchPriority="high"
            initial={reduced ? false : { scale: 1.06 }}
            animate={reduced ? undefined : { scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 border-t border-white/15 px-4 py-4 sm:px-6 sm:py-5">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/55">Vertex Group · Bengaluru</p>
              <p className="mt-1 font-display text-lg tracking-[-0.02em] sm:text-xl">Strategy, made tangible.</p>
            </div>
            <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.16em] text-red">Build with intent</span>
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
