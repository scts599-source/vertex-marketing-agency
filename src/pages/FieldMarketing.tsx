import { Seo } from "../components/Layout";
import { FinalCta, PageHero, Reveal, SectionHeading } from "../components/ui";
import { assetUrl } from "../config/site";

const services = [
  ["Brand Activations", "Designed brand moments that introduce a proposition and invite direct interaction."],
  ["Experiential Marketing", "Campaign experiences with a clear audience journey, brand role and follow-up objective."],
  ["On-ground Promotions", "Coordinated product or service promotion in appropriate physical locations."],
  ["Product Sampling", "Structured sampling programmes with distribution planning and responsible brand representation."],
  ["Event Marketing", "Pre-event, on-site and post-event marketing around a defined campaign purpose."],
  ["Retail Activations", "In-store or retail-environment activity designed around customer attention and action."],
  ["Promotional Campaigns", "Ground-level campaign support with agreed staffing, assets, routes and reporting."],
];

export default function FieldMarketing() {
  return (
    <>
      <Seo
        title="Field & Experiential Marketing Agency Bengaluru | Vertex Group"
        description="Explore Vertex Experiences for brand activations, experiential campaigns, on-ground promotions and retail activity in Bengaluru."
        path="/field-marketing"
        schema={[{ "@context": "https://schema.org", "@type": "Service", name: "Field and Experiential Marketing", provider: { "@type": "Organization", name: "Vertex Group" }, areaServed: "IN", serviceType: "Brand activation and experiential marketing" }]}
      />
      <PageHero
        eyebrow="Vertex Experiences"
        title={<>Take your brand beyond the <span className="text-red">screen.</span></>}
        copy="We create real-world brand experiences through field marketing, activations and on-ground engagement designed around meaningful customer interactions."
        primary={{ label: "Discuss an Experience", to: "/contact?service=Field%20Marketing%20%2F%20Experiential%20Marketing&intent=field-marketing" }}
        secondary={{ label: "Explore Services", to: "#services" }}
      >
        <div className="relative hidden aspect-[4/5] max-h-[580px] overflow-hidden border border-white/10 lg:block">
          <img src={assetUrl("images/hero-engineered.jpg")} alt="A visually considered real-world brand experience" className="h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent" />
          <p className="absolute bottom-6 left-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">Experience / Interaction / Memory</p>
        </div>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <SectionHeading eyebrow="What field marketing solves" title="Turn passive awareness into direct experience." copy="Use physical contact when a customer needs to see, try, hear or understand the brand in a way a screen cannot carry." />
          <div className="grid gap-px bg-ink/10 sm:grid-cols-2">
            {[
              ["Introduce", "Put a clear proposition directly in front of the right audience."],
              ["Demonstrate", "Let people experience product value or service benefits in context."],
              ["Invite action", "Create a meaningful next step instead of a passive brand encounter."],
              ["Generate insight", "Capture approved campaign signals that explain response and improve follow-up."],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.05} className="h-full"><article className="h-full bg-paper p-7"><span className="text-[10px] text-red">0{index + 1}</span><h3 className="mt-7 font-display text-2xl">{title}</h3><p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p></article></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#e9edf4] py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Service categories" title="Plan the experience around the objective." copy="Available scope is confirmed for each brief. We do not present external production partners or specialist execution as in-house capability." />
          <div className="mt-14 border-t border-ink/15">
            {services.map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.04}>
                <article className="grid gap-4 border-b border-ink/15 py-7 sm:grid-cols-[3rem_.75fr_1.25fr] sm:items-center">
                  <span className="text-[10px] text-red">0{index + 1}</span>
                  <h3 className="font-display text-2xl tracking-[-0.03em]">{title}</h3>
                  <p className="max-w-xl text-sm leading-6 text-ink/55">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading light eyebrow="Campaign planning" title="A clear plan behind every interaction." />
          <div className="mt-14 grid border-l border-t border-white/15 md:grid-cols-4">
            {[
              ["01", "Brief", "Objective, audience, location, timing and the action that matters."],
              ["02", "Design", "Experience format, message, visual language and customer journey."],
              ["03", "Coordinate", "Roles, assets, approvals, external partners and on-site readiness."],
              ["04", "Measure", "Observation, response and approved follow-up signals reported with context."],
            ].map(([number, title, copy]) => (
              <article key={title} className="min-h-56 border-b border-r border-white/15 p-7"><span className="text-[10px] text-red">{number}</span><h3 className="mt-8 font-display text-2xl">{title}</h3><p className="mt-4 text-sm leading-6 text-white/45">{copy}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="Execution and reporting" title="Coordinate carefully. Report honestly." copy="Scope, staffing, permissions, external partners and measurement must be agreed before deployment. Reporting reflects the agreed campaign and does not invent attendance or outcomes." />
          <div className="border-l-2 border-red pl-6 text-base leading-7 text-ink/60">The final structure is confirmed through a written brief. Vertex will not claim in-house capacity or historical events without supporting context.</div>
        </div>
      </section>

      <FinalCta eyebrow="Take the brand into the real world" title={<>Create a useful moment of <span className="text-red">attention.</span></>} copy="Tell us where the brand needs to show up, who should encounter it and what should happen next." button="DISCUSS AN EXPERIENCE" to="/contact?service=Field%20Marketing%20%2F%20Experiential%20Marketing&intent=field-marketing" />
    </>
  );
}
