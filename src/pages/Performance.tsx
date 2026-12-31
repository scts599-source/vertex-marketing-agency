import { Seo } from "../components/Layout";
import { Accordion, ButtonLink, FinalCta, PageHero, Reveal, SectionHeading } from "../components/ui";

const problems = [
  { title: "Traffic without conversions", copy: "Clicks are arriving, but the journey from ad to action is unclear or leaks intent before it becomes business value." },
  { title: "Leads without buying intent", copy: "Volume looks healthy on paper while sales teams spend time on enquiries that were never a strong fit." },
  { title: "Spend without clear visibility", copy: "Budget is moving across campaigns, but tracking and reporting do not connect activity to a useful commercial picture." },
];

const services = [
  { title: "Meta Advertising", copy: "Campaign structuring, audience development and creative testing across Facebook and Instagram, aligned to the action your business needs.", tags: ["Campaign architecture", "Audience testing"] },
  { title: "Google Advertising", copy: "Search and other relevant Google campaign formats built around intent, query quality, landing-page continuity and measured actions.", tags: ["Search intent", "Query review"] },
  { title: "Lead Generation", copy: "Acquisition journeys that consider lead quality from the start—from the promise in the ad to the questions asked in the form.", tags: ["Lead journeys", "Qualification"] },
  { title: "E-commerce Advertising", copy: "Paid acquisition planning for relevant product, catalogue and retargeting opportunities when an e-commerce offer and measurement setup are ready.", tags: ["Product focus", "Purchase journey"] },
  { title: "Conversion Tracking", copy: "A practical measurement setup covering meaningful actions, platform configuration and the limitations of attribution.", tags: ["Event planning", "Attribution clarity"] },
  { title: "Landing Page Optimisation", copy: "Review message continuity, friction and clear next steps from advertising to the page that receives the traffic.", tags: ["Message match", "Conversion friction"] },
  { title: "Creative Strategy and Testing", copy: "Angles, hooks, formats and message hierarchies designed for paid environments—not creative made as an afterthought.", tags: ["Messaging angles", "Test roadmaps"] },
  { title: "Campaign Reporting and Optimisation", copy: "Regular account review, practical reporting and measured changes to targeting, creative, budget and the customer journey.", tags: ["Observations", "Next actions"] },
];

const approach = [
  { name: "Research", copy: "Understand the offer, customer, economics, sales journey and existing evidence." },
  { name: "Strategy", copy: "Define channel roles, measurement, creative priorities and testing logic." },
  { name: "Campaign Setup", copy: "Build structure, audiences, assets and tracking checks with clear ownership." },
  { name: "Launch", copy: "Release the campaign with responsible access and a documented activation check." },
  { name: "Monitoring", copy: "Watch delivery, lead or sales quality, tracking integrity and spending pace." },
  { name: "Optimisation", copy: "Develop creative and adjust targeting or budgets based on useful evidence." },
  { name: "Reporting", copy: "Explain platform metrics, business signals and the next practical decision." },
];

const faqs = [
  { question: "Can you guarantee a specific number of leads or a fixed ROAS?", answer: "No. Outcomes depend on the offer, market, budget, sales process, creative, tracking and other variables. We set clear hypotheses and reporting rhythms, then optimise from real account evidence rather than promising a fixed result." },
  { question: "What happens in an initial campaign conversation?", answer: "We discuss your objective, current campaign setup, available tracking and the path from click to enquiry or purchase. If there is a potential fit, we clarify what should be reviewed next; it is a conversation, not a promise of a free audit or a generic score." },
  { question: "Do you work with an existing ad account?", answer: "Yes, where the account and business are a suitable fit. We begin by understanding its history, current setup and data quality before recommending changes. Access should remain under your business’s ownership." },
  { question: "Is ad spend included in your fee?", answer: "Media spend and professional fees should be scoped separately so you can see what goes to platforms and what pays for strategy and execution. The commercial proposal will define both clearly for your project." },
  { question: "How quickly should campaigns be judged?", answer: "There is no universal timeline. It depends on volume, sales cycle, budget, conversion definition and how much change is required. We agree review checkpoints and avoid declaring success or failure from insufficient signal." },
  { question: "How will reporting work?", answer: "Reporting is scoped around the actions that matter to your business, with campaign context, key observations and next actions. Where platform attribution and business records differ, we explain the difference rather than presenting platform numbers as absolute truth." },
];

export default function Performance() {
  return (
    <>
      <Seo title="Performance Marketing Agency Bengaluru | Vertex Group" description="Paid acquisition across Meta and Google, lead generation, conversion tracking and optimisation. Explore Vertex Group’s performance marketing approach." path="/performance-marketing" schema={[{ "@context": "https://schema.org", "@type": "Service", name: "Performance Marketing", provider: { "@type": "Organization", name: "Vertex Group" }, areaServed: "IN", serviceType: "Performance marketing and paid advertising" }]} />
      <PageHero eyebrow="Vertex Performance" title={<>Turn advertising into a measurable <span className="text-red">acquisition system.</span></>} copy="We connect paid media, creative testing and conversion measurement to help businesses attract qualified customers and make better advertising decisions." primary={{ label: "Discuss Your Campaign", to: "/contact?service=Performance%20Marketing&intent=campaign-discussion" }} secondary={{ label: "Explore Our Approach", to: "#approach" }} />

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <SectionHeading eyebrow="The problem" title={<>More activity<br />isn’t the answer.</>} copy="Paid media becomes expensive when the business question is vague. These are the gaps we look for first." />
          <div className="border-t border-ink/15">{problems.map((problem, index) => <Reveal key={problem.title} delay={index * 0.08}><article className="grid gap-4 border-b border-ink/15 py-8 sm:grid-cols-[3rem_1fr] sm:py-10"><span className="font-display text-xs text-red">0{index + 1}</span><div><h3 className="font-display text-2xl font-medium tracking-[-0.03em] sm:text-3xl">{problem.title}</h3><p className="mt-3 max-w-xl text-sm leading-6 text-ink/55">{problem.copy}</p></div></article></Reveal>)}</div>
        </div>
      </section>

      <section className="bg-[#e9edf4] py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Paid acquisition capabilities" title="The system around the spend." copy="Channel execution, creative and measurement are planned together so optimisation has something useful to work with." />
          <div className="mt-14 grid border-l border-t border-ink/15 md:grid-cols-2 lg:grid-cols-3">{services.map((service, index) => <Reveal key={service.title} delay={(index % 3) * 0.06} className="h-full"><article className="flex h-full min-h-72 flex-col border-b border-r border-ink/15 p-7 sm:p-8"><span className="text-[10px] tracking-[0.16em] text-blue">0{index + 1}</span><h3 className="mt-8 font-display text-2xl font-medium tracking-[-0.035em]">{service.title}</h3><p className="mt-4 text-sm leading-6 text-ink/55">{service.copy}</p><div className="mt-auto flex flex-wrap gap-2 pt-7">{service.tags.map((tag) => <span key={tag} className="border border-ink/15 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.12em] text-ink/45">{tag}</span>)}</div></article></Reveal>)}</div>
        </div>
      </section>

      <section id="approach" className="bg-ink py-20 text-white sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading light eyebrow="Our approach" title="Build the evidence. Then build the scale." copy="Five connected stages, with the pace and depth adapted to the maturity of your account and the decisions at stake." />
          <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-7">{approach.map((step, index) => <Reveal key={step.name} delay={index * 0.07} className="h-full"><article className="relative h-full bg-ink py-7 pr-5 md:px-5 lg:px-5"><span className="font-display text-xs text-red">0{index + 1}</span><h3 className="mt-10 font-display text-xl tracking-[-0.03em]">{step.name}</h3><p className="mt-4 text-sm leading-6 text-white/45">{step.copy}</p></article></Reveal>)}</div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Before increasing spend" title="Scale when the evidence—and the business—are ready." copy="More budget is not automatically better. A sensible next step depends on whether the campaign, customer economics and delivery operation can support it." />
          <div className="mt-12 grid border-l border-t border-ink/15 md:grid-cols-3">
            {[
              ["Reliable measurement", "Can you trust the key conversion signals enough to make a budget decision?"],
              ["Valuable outcomes", "Are leads or sales a good fit—and do the economics leave room to grow?"],
              ["Capacity to deliver", "Can the team respond, fulfil and support more demand without losing quality?"],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.06} className="h-full">
                <article className="h-full border-b border-r border-ink/15 p-6 sm:p-8">
                  <span className="text-[10px] font-semibold tracking-[0.15em] text-red">0{index + 1}</span>
                  <h3 className="mt-7 font-display text-2xl font-medium tracking-[-0.03em]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#e9edf4] py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <SectionHeading eyebrow="Access and ownership" title="The client account stays client-owned." copy="The exact access arrangement is agreed before work begins." />
          <div className="grid gap-px bg-ink/10 sm:grid-cols-3">
            {[
              ["Account ownership", "Business-owned ad accounts and access permissions remain in the client's control."],
              ["Agency access", "Vertex receives only the permissions needed for agreed campaign responsibilities."],
              ["Reporting", "The scope, cadence and commercial distinction between media spend and fees are documented."],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.06} className="h-full"><article className="h-full bg-[#e9edf4] p-6"><span className="text-[10px] text-red">0{index + 1}</span><h3 className="mt-7 font-display text-xl">{title}</h3><p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p></article></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Who we work with" title="For businesses ready to treat acquisition as a system." copy="The strongest fit is a business with a real offer, the capacity to respond to demand and an appetite to make decisions from evidence." />
          <div className="grid content-center gap-px bg-ink/10 sm:grid-cols-2">{["Consistent lead acquisition", "Better advertising efficiency", "Measurable customer acquisition", "Scalable paid marketing"].map((item, index) => <Reveal key={item} delay={index * 0.05}><div className="flex min-h-32 items-end bg-paper p-6"><span className="mr-4 text-xs text-red">0{index + 1}</span><h3 className="font-display text-xl leading-tight">{item}</h3></div></Reveal>)}</div>
        </div>
      </section>

      <section className="bg-[#e9edf4] py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div><SectionHeading eyebrow="Useful answers" title="Before you invest." copy="No universal promises. Just a clearer view of how the work is approached." /><ButtonLink to="/contact?service=Performance%20Marketing&intent=campaign-discussion" variant="dark" className="mt-8">Discuss Your Campaign</ButtonLink></div>
          <Reveal><Accordion items={faqs} /></Reveal>
        </div>
      </section>

      <FinalCta eyebrow="Make the next decision clearer" title={<>Let’s find a better next move for your ad spend.</>} copy="Share your objective, your current campaigns and where performance feels unclear. We’ll start by understanding the context." button="Discuss Your Campaign" to="/contact?service=Performance%20Marketing&intent=campaign-discussion" />
    </>
  );
}
