import { Seo } from "../components/Layout";
import { ConceptCard, FinalCta, PageHero, Reveal, SectionHeading } from "../components/ui";
import { assetUrl } from "../config/site";

const problems = [
  { title: "Random content", copy: "Individual posts go out without a clear role in the wider brand story, so consistency never becomes momentum." },
  { title: "Inconsistent brand perception", copy: "Visual language, tone and quality shift from post to post, making the business harder to recognise and trust." },
  { title: "Views without objectives", copy: "Attention is reported without asking what it was meant to achieve—or what the audience should understand and do next." },
];

const services = [
  { title: "Social Media Strategy", copy: "A channel plan built around audience, brand positioning, content roles and the commercial objective behind the presence.", deliverable: "Channel & content direction" },
  { title: "Content Creation", copy: "Original posts and campaign assets developed from clear content pillars rather than a stream of disconnected ideas.", deliverable: "Platform-ready content" },
  { title: "Reels & Video Editing", copy: "Short-form concepts, edits, pacing, captions and adaptations designed for how people actually watch and engage.", deliverable: "Short-form video systems" },
  { title: "Graphic Design", copy: "A recognisable visual language across static posts, carousels, campaign key visuals and everyday brand communication.", deliverable: "Cohesive design assets" },
  { title: "Content Calendars", copy: "A practical publishing plan that connects themes, formats, responsibilities and key business moments in advance.", deliverable: "Planned publishing rhythm" },
  { title: "Account Management", copy: "Coordinated publishing, profile upkeep and agreed community workflows, with scope and response ownership made clear.", deliverable: "Day-to-day coordination" },
];

const process = [
  { name: "Understand", copy: "Get close to the brand, audience, offer, category and current perception." },
  { name: "Strategise", copy: "Define content pillars, formats, tone, channel roles and useful measures." },
  { name: "Create", copy: "Develop concepts, write, design, shoot and edit against the agreed direction." },
  { name: "Publish", copy: "Coordinate the calendar, platform details and agreed account workflows." },
  { name: "Analyse", copy: "Review content patterns and audience response to sharpen the next cycle." },
];

const concepts = [
  { image: assetUrl("images/concept-commerce.jpg"), title: "Everyday objects, reframed", discipline: "Product brand · Social direction", summary: "A restrained visual system using light, crop and repetition to make everyday products feel recognisable without relying on promotional clutter.", deliverables: ["Visual territory", "Nine-post launch system", "Reels treatments"], index: "C/01" },
  { image: assetUrl("images/concept-hospitality.jpg"), title: "The hour before arrival", discipline: "Hospitality · Campaign concept", summary: "An editorial social direction built around anticipation: sound, small rituals and detail-led film instead of generic destination montages.", deliverables: ["Campaign platform", "Short film treatment", "Creator briefing"], index: "C/02" },
  { image: assetUrl("images/concept-culture.jpg"), title: "City in the margins", discipline: "Culture · Editorial content", summary: "A modular content identity for documenting people, places and creative work through bold typography, field notes and intimate photography.", deliverables: ["Editorial identity", "Interview formats", "Motion templates"], index: "C/03" },
];

export default function Social() {
  return (
    <>
      <Seo title="Social Media Marketing Agency Bengaluru | Vertex Group" description="Social media strategy, content creation, reels, design, calendars and account management from Vertex Group Bengaluru. Build a brand people remember." path="/social-media-marketing" schema={[{ "@context": "https://schema.org", "@type": "Service", name: "Social Media Marketing", provider: { "@type": "Organization", name: "Vertex Group" }, areaServed: "IN", serviceType: "Social media strategy and content creation" }]} />
      <PageHero eyebrow="Vertex Social" title={<>Build a brand people <span className="text-red">remember.</span></>} copy="We combine brand positioning, creative direction and consistent content production to help businesses develop a distinctive social media presence." primary={{ label: "Build Your Brand", to: "/contact?service=Social%20Media%20Marketing&intent=social-project" }}>
        <div className="relative hidden aspect-[4/5] max-h-[580px] overflow-hidden border border-white/10 lg:block"><img src={assetUrl("images/social-production.jpg")} alt="A carefully lit content production set with a cinema camera" className="h-full w-full object-cover opacity-75" fetchPriority="high" /><div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" /><div className="absolute bottom-6 left-6 right-6 flex items-end justify-between border-t border-white/25 pt-4 text-[9px] uppercase tracking-[0.18em]"><span>Identity / Content / Trust</span><span className="text-red">Vertex Social</span></div></div>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="The problem" title="Posting consistently isn’t a strategy." copy="A full calendar can still leave a brand unclear. The issue is usually not effort—it is the absence of a connecting idea." />
          <div className="mt-14 grid border-l border-t border-ink/15 md:grid-cols-3">{problems.map((problem, index) => <Reveal key={problem.title} delay={index * 0.08} className="h-full"><article className="h-full border-b border-r border-ink/15 p-7 sm:p-9"><span className="font-display text-xs text-red">0{index + 1}</span><h3 className="mt-10 font-display text-2xl font-medium tracking-[-0.035em] sm:text-3xl">{problem.title}</h3><p className="mt-4 text-sm leading-6 text-ink/55">{problem.copy}</p></article></Reveal>)}</div>
        </div>
      </section>

      <section className="bg-[#eceef2] py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Position before posting" title="A brand is more than how it looks." copy="Brand positioning gives your audience a clear reason to choose you. It guides what you say, what you show and how your content earns recognition over time." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["Who it is for", "Know which customers the brand is trying to reach—and what matters to them."],
              ["Why it matters", "Explain the value in customer language, not just a list of features."],
              ["What makes it distinct", "Express a credible difference consistently across content and campaigns."],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className="h-full border-t-2 border-red bg-paper p-6 sm:p-8">
                  <span className="text-[10px] font-semibold tracking-[0.15em] text-ink/35">0{index + 1}</span>
                  <h3 className="mt-7 font-display text-2xl font-medium tracking-[-0.03em]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading light eyebrow="Creative capabilities" title="A brand system, expressed in content." copy="Strategy and production sit together, so what goes live is both recognisably yours and built for the platform." />
          <div className="mt-14 grid gap-x-10 md:grid-cols-2">{services.map((service, index) => <Reveal key={service.title} delay={(index % 2) * 0.06}><article className="grid gap-5 border-t border-white/15 py-7 sm:grid-cols-[2.5rem_1fr_auto] sm:items-start"><span className="text-[10px] tracking-[0.16em] text-red">0{index + 1}</span><div><h3 className="font-display text-2xl tracking-[-0.03em]">{service.title}</h3><p className="mt-3 max-w-lg text-sm leading-6 text-white/45">{service.copy}</p></div><p className="text-[9px] uppercase tracking-[0.14em] text-blue-300 sm:max-w-28 sm:text-right">{service.deliverable}</p></article></Reveal>)}</div>
        </div>
      </section>

      <section className="bg-[#e9edf4] py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Our process" title="From brand understanding to a better next cycle." />
          <div className="mt-14 grid gap-0 md:grid-cols-5">{process.map((step, index) => <Reveal key={step.name} delay={index * 0.07}><article className="relative border-t border-ink/20 py-7 pr-6 md:min-h-64"><span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-red" /><span className="text-[10px] tracking-[0.16em] text-ink/40">0{index + 1}</span><h3 className="mt-8 font-display text-2xl tracking-[-0.03em]">{step.name}</h3><p className="mt-4 text-sm leading-6 text-ink/55">{step.copy}</p></article></Reveal>)}</div>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-ink/55">Deliverables, approval stages and publishing responsibilities are agreed in scope. Content may require client approval before scheduling or publication; analysis is reported at the agreed review point.</p>
        </div>
      </section>

      <section id="portfolio" className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Visual portfolio · Concept work" title="Three directions. Zero invented clients." copy="These self-initiated concept projects demonstrate creative thinking and art direction only. They are not client commissions, published campaigns or evidence of commercial performance." />
          <div className="mt-14 grid gap-x-7 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{concepts.map((concept, index) => <Reveal key={concept.title} delay={index * 0.08}><ConceptCard {...concept} /></Reveal>)}</div>
        </div>
      </section>

      <FinalCta eyebrow="Make attention mean something" title={<>Let’s make your brand impossible to overlook.</>} copy="Tell us where your brand feels inconsistent, what your audience needs to understand and what you want social media to achieve." button="Start Your Social Media Project" to="/contact?service=Social%20Media%20Marketing&intent=social-project" />
    </>
  );
}
