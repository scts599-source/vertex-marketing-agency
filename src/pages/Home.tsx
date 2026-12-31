import { Link } from "react-router-dom";
import { Seo } from "../components/Layout";
import { HomeHero, ProcessScene } from "../components/Scenes";
import { Accordion, FinalCta, Reveal, SectionHeading, TextLink } from "../components/ui";
import { assetUrl } from "../config/site";

const services = [
  {
    number: "01",
    title: "Performance Marketing",
    copy: "Reach people with a reason to act. We plan paid campaigns, conversion journeys and measurement around the customers your business needs.",
    image: assetUrl("images/performance-strategy.jpg"),
    alt: "Campaign planning materials laid out for a strategy session",
    to: "/performance-marketing",
    link: "See how performance works",
  },
  {
    number: "02",
    title: "Social Media & Brand",
    copy: "Give people a clearer reason to remember you. We connect positioning, content and creative into a consistent brand presence.",
    image: assetUrl("images/social-production.jpg"),
    alt: "A camera and lighting setup prepared for content production",
    to: "/social-media-marketing",
    link: "See how social builds brands",
  },
];

const challenges = [
  {
    title: "People don’t see what makes you different.",
    copy: "Clarify who the brand is for, what it helps them do and why your offer deserves consideration.",
  },
  {
    title: "Ads bring activity, not the right enquiries.",
    copy: "Connect the campaign promise to the landing experience, lead quality and the way sales follows up.",
  },
  {
    title: "Content and campaigns feel disconnected.",
    copy: "Bring brand voice, creative direction and paid testing into one plan instead of separate streams of work.",
  },
];

const questions = [
  {
    question: "What does brand positioning actually mean?",
    answer: "Positioning is the clear place you want your brand to hold in a customer’s mind: who you serve, which need you meet, and what makes your approach relevant and distinct. It gives your messaging, content and campaigns a consistent point of view.",
  },
  {
    question: "How do you scale marketing without wasting budget?",
    answer: "First check that important actions are tracked, leads or sales are worth pursuing, and the business can handle more demand. Then test improvements and increase investment in measured steps, watching the quality and economics—not just the volume of clicks.",
  },
  {
    question: "Do I need performance marketing and social media?",
    answer: "Not necessarily. The right mix depends on the business goal, audience and what is already working. We can focus on one discipline or connect both when that will better support the objective.",
  },
  {
    question: "What should I have ready for a first conversation?",
    answer: "A sense of what the business wants to achieve, who it wants to reach and what feels stuck is enough to begin. Existing campaigns, customer insights or performance data are useful if you have them, but you do not need a finished marketing plan.",
  },
  {
    question: "Can an agency promise a fixed result?",
    answer: "No responsible partner can guarantee a specific return or lead volume before understanding the offer, market, budget and sales process. We agree what to measure, explain what the evidence shows and make recommendations without hiding the limits.",
  },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Vertex Group | Growth Marketing & Brand Strategy — Bengaluru"
        description="Build a clearer path to growth with Vertex Group. We connect brand positioning, paid acquisition and creative around your business goals."
        path="/"
        schema={[{ "@context": "https://schema.org", "@type": "WebSite", name: "Vertex Group", inLanguage: "en-IN" }]}
      />
      <HomeHero />

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <SectionHeading
              eyebrow="Does this sound familiar?"
              title="Marketing is happening. Is it moving the business forward?"
              copy="When activity is high but the next move is still unclear, more output is rarely the first answer. Start with the problem customers and the business actually need solved."
            />
            <div className="border-t border-ink/15">
              {challenges.map((challenge, index) => (
                <Reveal key={challenge.title} delay={index * 0.06}>
                  <article className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[2rem_1fr] sm:gap-5 sm:py-7">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-red">0{index + 1}</span>
                    <div>
                      <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.025em] sm:text-2xl">{challenge.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-ink/55">{challenge.copy}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="expertise" className="border-t border-ink/10 bg-[#eceef2] py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="Where we can help" title="Build a brand people remember. Make acquisition more deliberate." copy="Bring in the discipline your business needs now. Connect the two when the strategy calls for it." />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08}>
                <article className="group flex h-full flex-col bg-ink text-white">
                  <Link to={service.to} className="relative block aspect-[16/9] overflow-hidden" aria-label={service.link}>
                    <img src={service.image} alt={service.alt} loading="lazy" className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.035]" />
                    <span className="absolute left-5 top-5 border border-white/25 bg-ink/60 px-3 py-2 text-[10px] tracking-[0.15em]">{service.number}</span>
                  </Link>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.04em] sm:text-3xl">{service.title}</h3>
                    <p className="mt-3 max-w-lg text-sm leading-6 text-white/60">{service.copy}</p>
                    <div className="mt-7"><TextLink to={service.to} className="text-white">{service.link}</TextLink></div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="How we think" title="The work should answer a business question." copy="A few practical principles keep the plan grounded in your customers and the decisions your team needs to make." />
          <div className="mt-12 grid border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Position before promotion", "Make the audience, value and reason to choose you clear before amplifying the message."],
              ["Connect creative to intent", "Give each campaign and piece of content a clear role in the customer journey."],
              ["Measure what matters", "Use relevant business outcomes and be candid about gaps in tracking or attribution."],
              ["Scale when it makes sense", "Use evidence, customer quality and operational capacity to guide the next investment."],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.05} className="h-full">
                <article className="h-full border-b border-r border-ink/15 p-6 sm:p-7">
                  <span className="font-display text-xs text-red">0{index + 1}</span>
                  <h3 className="mt-8 font-display text-xl font-medium leading-tight tracking-[-0.03em] sm:text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/55">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessScene />

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Good questions to ask" title="Before you invest." copy="Clear answers help you decide whether the approach—and the agency—is right for your business." />
            <Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">Still weighing it up? Talk to us</Link>
          </div>
          <Reveal><Accordion items={questions} /></Reveal>
        </div>
      </section>

      <FinalCta
        eyebrow="Start with the real business question"
        title={<>Let’s find the right next move for your growth.</>}
        copy="Tell us what you want to achieve and what feels stuck. We’ll start with your context—not a pre-selected package."
        button="Talk Through Your Growth Plan"
        to="/contact?intent=growth-conversation"
      />
    </>
  );
}
