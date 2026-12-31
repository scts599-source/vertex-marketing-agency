import { EnquiryForm } from "../components/Forms";
import { Seo } from "../components/Layout";
import { PageHero, Reveal, SectionHeading } from "../components/ui";
import { siteConfig, whatsappUrl } from "../config/site";
import { trackEvent } from "../lib/analytics";

const nextSteps = siteConfig.formEndpoint
  ? [
      ["01", "Review", "We read your objectives, requirements and service context."],
      ["02", "Conversation", "If there is a potential fit, we use your supplied details to discuss the brief."],
      ["03", "Scope", "The next step is shaped around the work required—not a pre-selected package."],
    ]
  : siteConfig.contactEmail
    ? [
        ["01", "Prepare", "The form opens an email draft with the details you choose to share."],
        ["02", "Send", "Review and send the message from your email app so Vertex receives it."],
        ["03", "Follow up", "If the brief is a potential fit, the next conversation can focus on scope."],
      ]
    : [
        ["01", "Prepare", "Use the form to capture your objectives and project context."],
        ["02", "Save", "Download the brief to your device; it is not sent to Vertex."],
        ["03", "Delivery setup", "A verified inbox or enquiry endpoint is needed before this website can receive leads."],
      ];

const introduction = siteConfig.formEndpoint
  ? "Tell us about your business, your objective and what you’re looking to achieve. We’ll review your enquiry and follow up about fit and next steps."
  : siteConfig.contactEmail
    ? "Tell us what you’re working toward. The form will prepare an email for you to review and send from your email app."
    : "Tell us what you’re working toward and save a project brief to your device. Enquiry delivery is not configured yet, so Vertex will not receive a submission today.";

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Vertex Group | Start a Growth Project"
        description="Tell Vertex Group about your business, growth objectives and marketing requirements. Start a conversation about performance marketing or social media in Bengaluru."
        path="/contact"
      />
      <PageHero
        eyebrow="Start a project"
        title={<>Let’s talk about your next stage of <span className="text-red">growth.</span></>}
        copy={introduction}
      />
      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
          <Reveal>
            <div className="mb-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-red">Project enquiry</p>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.045em] sm:text-5xl">Give us the useful context.</h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-ink/55">Specific objectives and honest constraints help us have a more useful first conversation. Fields marked * are required.</p>
            </div>
            <EnquiryForm />
          </Reveal>
          <aside className="lg:pt-1">
            <Reveal delay={0.12}>
              <div className="border-t border-ink/20 pt-6">
                <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">What happens next</h2>
                <ol className="mt-6 space-y-7">
                  {nextSteps.map(([number, title, copy]) => (
                    <li key={number} className="grid grid-cols-[2rem_1fr] gap-3">
                      <span className="text-[10px] text-red">{number}</span>
                      <div>
                        <h3 className="font-display text-xl">{title}</h3>
                        <p className="mt-2 text-sm leading-6 text-ink/50">{copy}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-12 border-t border-ink/20 pt-6">
                <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">Business location</h2>
                <p className="mt-4 font-display text-2xl">{siteConfig.city}</p>
              </div>
              {(siteConfig.contactEmail || whatsappUrl) && (
                <div className="mt-12 border-t border-ink/20 pt-6">
                  <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">Direct contact</h2>
                  {siteConfig.contactEmail && <a className="mt-4 block break-all font-display text-xl underline decoration-ink/20 underline-offset-4" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>}
                  {siteConfig.phoneNumber && <a className="mt-3 block font-display text-lg underline decoration-ink/20 underline-offset-4" href={`tel:+91${siteConfig.phoneNumber}`}>+91 {siteConfig.phoneNumber}</a>}
                  {whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent("contact", { method: "whatsapp" })} className="mt-5 inline-block border border-ink px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em]">Open WhatsApp</a>}
                </div>
              )}
            </Reveal>
          </aside>
        </div>
      </section>
      <section className="bg-[#e9edf4] py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="A useful first brief"
            title="Objective. Audience. Obstacle."
            copy="You do not need a finished marketing plan. Tell us what the business needs to achieve, who it needs to reach and what currently feels stuck. That is enough to begin."
          />
        </div>
      </section>
    </>
  );
}
