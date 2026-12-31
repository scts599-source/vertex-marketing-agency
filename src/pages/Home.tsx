import { Link } from "react-router-dom";
import { Seo } from "../components/Layout";
import { HomeHero, ProcessScene } from "../components/Scenes";
import { Accordion, FinalCta, Reveal, SectionHeading, TextLink } from "../components/ui";
import { assetUrl } from "../config/site";

const services = [
  {
    number: "01",
    title: "Vertex Performance",
    copy: "Paid advertising, customer acquisition, lead generation, conversion tracking and campaign optimisation.",
    image: assetUrl("images/performance-strategy.jpg"),
    alt: "Campaign planning materials laid out for a strategy session",
    to: "/performance-marketing",
    link: "See how performance works",
  },
  {
    number: "02",
    title: "Vertex Social",
    copy: "Social media strategy, content production, creative direction, brand positioning and account management.",
    image: assetUrl("images/social-production.jpg"),
    alt: "A camera and lighting setup prepared for content production",
    to: "/social-media-marketing",
    link: "See how social builds brands",
  },
  {
    number: "03",
    title: "Vertex Experiences",
    copy: "Field marketing, experiential campaigns, brand activations and on-ground promotions.",
    image: assetUrl("images/hero-engineered.jpg"),
    alt: "A premium real-world brand experience concept",
    to: "/field-marketing",
    link: "Explore field marketing",
  },
];

const challenges = [
  {
    title: "Marketing spend has no clear return.",
    copy: "Without a clear commercial target and useful measurement, budget decisions become expensive guesses.",
  },
  {
    title: "Poor-quality leads are consuming the sales team.",
    copy: "Weak audience, offer and qualification design can create volume without creating the right conversations.",
  },
  {
    title: "Weak positioning leaves the brand interchangeable.",
    copy: "When the difference is unclear, customers have little reason to choose you over a familiar alternative.",
  },
  {
    title: "Social communication is inconsistent.",
    copy: "Disconnected posts make recognition harder and prevent content from building a coherent brand memory.",
  },
  {
    title: "Advertising and creative operate in separate directions.",
    copy: "A strong campaign needs the message, format and landing journey to reinforce the same customer promise.",
  },
  {
    title: "Campaign measurement does not inform decisions.",
    copy: "Platform activity is not enough. Vertex connects meaningful signals, limitations and next actions to the business objective.",
  },
];

const questions = [
  {
    question: "What services does Vertex offer?",
    answer: "Vertex works across performance marketing, social media marketing and field or experiential marketing. Each engagement is shaped around the business objective; a client may choose one division independently.",
  },
  {
    question: "How does Vertex approach performance marketing?",
    answer: "We connect campaign strategy, paid media, creative testing, conversion measurement and optimisation. Research comes before launch, and budget moves follow evidence, customer quality and operational capacity.",
  },
  {
    question: "How is agency management charged?",
    answer: "Agency fees are scoped separately from advertising spend or external production costs. The proposal identifies the responsibilities, reporting cadence and commercial terms for the engagement.",
  },
  {
    question: "Is advertising expenditure separate from agency fees?",
    answer: "Yes. Media spend is paid to the relevant advertising platform, while agency fees cover Vertex's strategy and execution. Every proposal should make that distinction and any taxes or third-party costs clear.",
  },
  {
    question: "How is campaign performance measured?",
    answer: "We agree meaningful actions and reporting periods before execution. We distinguish platform metrics from attributed and verified business outcomes, and explain where attribution or data limitations remain.",
  },
  {
    question: "Can I choose one division independently?",
    answer: "Yes. Performance, social and field marketing can be scoped independently when that is the right first move. Divisions coordinate only when a connected brief creates clear value.",
  },
  {
    question: "How does the onboarding process work?",
    answer: "We begin by understanding the objective, audience, existing work and constraints. Then we define a practical strategy, scope, ownership and measurement plan before work is approved and implemented.",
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
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
              ["Strategy before execution", "A clear objective prevents spend and creative effort from moving in unrelated directions."],
              ["Creative backed by commercial objectives", "Creative earns attention, but it should also support a specific customer action or brand outcome."],
              ["Measurement and transparent reporting", "Owners need to understand what worked, what did not and what evidence the conclusion is based on."],
              ["Clear ownership and continuous improvement", "Responsibilities stay visible, while results and feedback inform the next practical improvement."],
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

      <section className="overflow-hidden bg-ink py-16 text-white sm:py-20 lg:py-24">
        <div className="shell">
          <div className="grid gap-7 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <SectionHeading light eyebrow="Built around your business" title="Different businesses. Different growth questions." copy="Marketing should fit the offer, audience and buying journey—not a one-size-fits-all playbook." />
            <p className="max-w-xl text-sm leading-6 text-white/45 lg:justify-self-end">Examples of the business types we can support. These are not presented as a client list or as claims about previous results.</p>
          </div>
          <div className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Device care & repair", "iPhone and MacBook service businesses"],
              ["02", "Clothing & fashion", "Independent clothing labels and retail brands"],
              ["03", "Corporate businesses", "Private limited companies and B2B teams"],
              ["04", "And more", "Bring us your audience, offer and next business goal"],
            ].map(([number, title, copy], index) => (
              <Reveal key={title} delay={index * 0.07} className="h-full">
                <article className="group flex h-full min-h-48 flex-col justify-between bg-ink p-6 transition-colors duration-300 hover:bg-white/[0.04] sm:min-h-56 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.16em] text-red">{number}</span>
                    <span aria-hidden="true" className="h-px w-8 bg-white/25 transition-all duration-300 group-hover:w-12 group-hover:bg-red" />
                  </div>
                  <div className="mt-10">
                    <h3 className="font-display text-xl font-medium leading-tight tracking-[-0.025em] sm:text-2xl">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/50">{copy}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
        eyebrow="Start a conversation"
        title={<>Your next stage of growth starts with the right strategy.</>}
        copy="Tell us about your business, your objectives and the challenges you're trying to solve. Let's identify the right direction."
        button="START A CONVERSATION"
        to="/contact?intent=growth-conversation"
      />
    </>
  );
}
