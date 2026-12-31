import { Seo } from "../components/Layout";
import { FinalCta, PageHero, Reveal, SectionHeading } from "../components/ui";

export default function Results() {
  return (
    <>
      <Seo title="Marketing Results & Case Studies | Vertex Group" description="Vertex Group's approach to reporting, client results, platform metrics and honest advertising measurement." path="/results" />
      <PageHero eyebrow="Results" title={<>Evidence with context. <span className="text-red">Not invented numbers.</span></>} copy="Vertex publishes performance claims only when the client, period, work delivered and measurement approach can be verified." primary={{ label: "Discuss Your Growth Brief", to: "/contact" }} />
      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Case-study standards" title="A result means more than a dashboard screenshot." copy="Before a result is presented, it must distinguish the source, timeframe and meaning of each figure." />
          <div className="mt-14 grid border-l border-t border-ink/15 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Client context", "The business, challenge and reporting period."],
              ["Work delivered", "The strategy, channels, creative and execution."],
              ["Platform metrics", "Reach, impressions, clicks or conversions shown as platform data—not universal outcomes."],
              ["Attributed revenue", "Revenue linked through an agreed tracking or reporting method, with limitations identified."],
              ["Total business revenue", "Revenue for the business, not automatically attributed to Vertex or a campaign."],
              ["Outcome", "A clear explanation of what changed, what cannot be proven and what the evidence recommends."],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={(index % 3) * 0.06} className="h-full"><article className="h-full min-h-56 border-b border-r border-ink/15 p-7"><span className="text-[10px] text-red">0{index + 1}</span><h3 className="mt-7 font-display text-2xl">{title}</h3><p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p></article></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink py-20 text-white sm:py-28 lg:py-32">
        <div className="shell grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
          <SectionHeading light eyebrow="Current status" title="Verified case studies are not listed yet." copy="No approved client story or performance figure has been supplied for publication." />
          <div className="border-t border-white/15 py-7 text-sm leading-7 text-white/55">A smaller, documented portfolio is more useful than fabricated claims. When approved evidence is available, it will include the client context, challenge, strategy, execution, timeframe, metrics, measurement method and actual outcome.</div>
        </div>
      </section>
      <FinalCta eyebrow="Start with your own baseline" title={<>Let’s define what a meaningful result looks like.</>} copy="Agree the objective and measurement before work begins, so reporting can be useful and honest." button="START A CONVERSATION" to="/contact" />
    </>
  );
}
