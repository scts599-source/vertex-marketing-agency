import { Seo } from "../components/Layout";
import { FinalCta, PageHero, Reveal, SectionHeading, TextLink } from "../components/ui";

const divisions = [
  { name: "Vertex Performance", number: "01", copy: "Paid media, acquisition journeys and conversion measurement built around a clear commercial objective.", detail: "Meta Advertising · Google Advertising · Lead Generation · Tracking · Optimisation", to: "/performance-marketing", link: "Explore Vertex Performance", accent: "red" },
  { name: "Vertex Social", number: "02", copy: "Brand strategy translated into consistent content, distinctive creative and a social presence that earns attention.", detail: "Social Strategy · Content · Reels · Design · Calendars · Account Management", to: "/social-media-marketing", link: "Explore Vertex Social", accent: "blue" },
  { name: "Vertex Experiences", number: "03", copy: "Field marketing and experiential activity for considered, real-world customer interactions.", detail: "Brand Activations · Sampling · Retail · Events · On-ground Promotions", to: "/field-marketing", link: "Explore Vertex Experiences", accent: "red" },
];

const values = [
  { name: "Accountability", copy: "Own the recommendation, the execution and the honest read on what happened next." },
  { name: "Strategic Thinking", copy: "Start with the business question and make channel choices serve the answer." },
  { name: "Creative Excellence", copy: "Hold the work to a high standard without separating creativity from its purpose." },
  { name: "Measurable Execution", copy: "Define meaningful actions, build measurement carefully and report limitations clearly." },
  { name: "Long-Term Partnerships", copy: "Build shared context and better systems rather than chasing isolated short-term activity." },
];

export default function About() {
  return (
    <>
      <Seo title="About Vertex Group | Strategy-Led Growth Agency Bengaluru" description="Meet Vertex Group’s approach, mission, values and three divisions: Vertex Performance, Vertex Social and Vertex Experiences in Bengaluru, India." path="/about" />
      <PageHero eyebrow="About Vertex Group" title={<>Built around one belief: growth should have <span className="text-red">direction.</span></>} copy="Vertex Group brings performance marketing, social media marketing and experiential marketing into one strategic view of how businesses earn attention, acquire customers and build lasting brand value." primary={{ label: "Start a Conversation", to: "/contact" }} />

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading eyebrow="The group philosophy" title="Different disciplines. One business direction." />
          <Reveal><div className="space-y-6 text-lg leading-8 text-ink/65"><p>Performance marketing makes acquisition more deliberate. Social media builds the recognition and trust that support demand. Experiential marketing creates direct, real-world brand encounters.</p><p>Vertex connects these capabilities without forcing every business into every service. The objective determines the mix.</p><div className="border-l-2 border-red pl-6 font-display text-2xl leading-tight tracking-[-0.03em] text-ink sm:text-3xl">Our mission is to turn marketing capability into focused action—and focused action into measurable business value.</div></div></Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading light eyebrow="Three divisions" title="Specialist focus, shared standards." copy="Performance and Social are the group’s immediate commercial priorities. Experiences extends the same strategic thinking into physical brand moments." />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">{divisions.map((division, index) => <Reveal key={division.name} delay={index * 0.1} className="h-full"><article className={`flex h-full min-h-[420px] flex-col border-t-2 bg-white/[0.035] p-7 sm:p-10 ${division.accent === "red" ? "border-red" : "border-blue"}`}><span className="text-[10px] tracking-[0.18em] text-white/35">{division.number}</span><h3 className="mt-12 font-display text-3xl font-medium tracking-[-0.045em] sm:text-4xl">{division.name}</h3><p className="mt-5 max-w-lg text-base leading-7 text-white/55">{division.copy}</p><p className="mt-6 text-[10px] uppercase leading-5 tracking-[0.12em] text-white/35">{division.detail}</p><div className="mt-auto pt-10"><TextLink to={division.to} className="text-white">{division.link}</TextLink></div></article></Reveal>)}</div>
        </div>
      </section>

      <section className="bg-[#e9edf4] py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <SectionHeading eyebrow="Leadership and collaboration" title="One accountable direction per engagement." copy="Vertex keeps specialist focus while making client communication, delivery ownership and reporting clear." />
          <div className="grid gap-px bg-ink/10 sm:grid-cols-2">
            {[
              ["Leadership", "Strategic direction and material delivery decisions remain under Vertex leadership. Individual biographies and approved portraits are published only when confirmed."],
              ["Team structure", "People are assigned to the skills and responsibilities required by the brief. Vertex does not present a large team or fixed infrastructure that has not been established."],
              ["Client collaboration", "The client approves objectives and relevant stages; specialist workstreams communicate through an agreed primary point of contact."],
              ["Reporting ownership", "Responsibilities, reporting cadence and handoffs are defined in scope so activity is not fragmented between disciplines."],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.05} className="h-full"><article className="h-full bg-[#e9edf4] p-7"><span className="text-[10px] text-red">0{index + 1}</span><h3 className="mt-7 font-display text-2xl">{title}</h3><p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p></article></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="What guides the work" title="Values with practical consequences." />
          <div className="mt-14 border-t border-ink/15">{values.map((value, index) => <Reveal key={value.name}><article className="grid gap-4 border-b border-ink/15 py-7 md:grid-cols-[3rem_.7fr_1fr] md:items-center"><span className="text-[10px] text-red">0{index + 1}</span><h3 className="font-display text-2xl tracking-[-0.03em] sm:text-3xl">{value.name}</h3><p className="max-w-xl text-sm leading-6 text-ink/55">{value.copy}</p></article></Reveal>)}</div>
        </div>
      </section>

      <FinalCta eyebrow="A partnership with direction" title={<>Bring us the business question.</>} copy="We’ll help define which discipline deserves attention first—and what useful progress should look like." button="Start a Project" />
    </>
  );
}
