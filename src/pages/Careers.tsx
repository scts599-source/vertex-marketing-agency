import { ApplicationForm } from "../components/Forms";
import { Seo } from "../components/Layout";
import { PageHero, Reveal, SectionHeading } from "../components/ui";

const disciplines = [
  { name: "Video Editor", focus: "Short-form storytelling, pacing, sound and platform-native craft." },
  { name: "Graphic Designer", focus: "Visual systems, campaign assets and clear brand expression." },
  { name: "Performance Marketing Executive", focus: "Campaign execution, measurement and evidence-led optimisation." },
  { name: "Social Media Executive", focus: "Content planning, publishing coordination and brand consistency." },
  { name: "Internships", focus: "Discipline-specific learning through real responsibilities when a suitable programme is confirmed." },
];

const culture = [
  { title: "Think before making", copy: "Understand the objective and audience before reaching for a format, platform or tactic." },
  { title: "Create with purpose", copy: "Care about craft, and be able to explain the job each creative choice is doing." },
  { title: "Take ownership", copy: "Follow work through, communicate clearly and stay accountable for the next action." },
  { title: "Learn from evidence", copy: "Stay curious about performance and audience response without reducing every decision to a metric." },
];

export default function Careers() {
  return (
    <>
      <Seo title="Careers at Vertex Group | Build What’s Next" description="Explore Vertex Group’s culture and send a general application for video, design, performance marketing, social media or internships in Bengaluru." path="/careers" />
      <PageHero eyebrow="Careers at Vertex" title={<>Build what’s next with <span className="text-red">Vertex.</span></>} copy="We’re building a team of people who think strategically, create with purpose and take ownership of their work." primary={{ label: "Send a General Application", to: "#general-application" }} />

      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <SectionHeading eyebrow="How we want to work" title="High standards. Clear thinking. Shared ownership." copy="Culture is expressed in how the work gets done, not in a list of invented perks. These are the working principles Vertex wants candidates to understand." />
          <div className="mt-14 grid border-l border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">{culture.map((item, index) => <Reveal key={item.title} delay={index * 0.06} className="h-full"><article className="h-full border-b border-r border-ink/15 p-7"><span className="text-[10px] text-red">0{index + 1}</span><h3 className="mt-10 font-display text-2xl tracking-[-0.03em]">{item.title}</h3><p className="mt-4 text-sm leading-6 text-ink/55">{item.copy}</p></article></Reveal>)}</div>
          <Reveal><div className="mt-10 grid gap-5 border-y border-ink/15 py-6 md:grid-cols-[.45fr_1.55fr] md:items-center"><h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">The values behind the culture</h3><ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink/65">{["Accountability", "Strategic Thinking", "Creative Excellence", "Measurable Execution", "Long-Term Partnerships"].map((value) => <li key={value} className="before:mr-2 before:text-red before:content-['—']">{value}</li>)}</ul></div></Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div><SectionHeading light eyebrow="Current openings" title="No confirmed vacancies are listed right now." copy="Vertex will mark a role as open only when an actual vacancy is confirmed. Until then, you can register your interest through a general application." /></div>
          <Reveal><div className="border-t border-white/15">{disciplines.map((role) => <article key={role.name} className="grid gap-3 border-b border-white/15 py-6 sm:grid-cols-[1fr_auto]"><div><h3 className="font-display text-xl tracking-[-0.02em]">{role.name}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-white/40">{role.focus}</p></div><p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-blue-300 sm:text-right">General interest only<br /><span className="font-normal text-white/30">Not an active vacancy</span></p></article>)}</div><p className="mt-5 text-xs leading-5 text-white/35">Submitting a general application does not create an employment offer or guarantee an interview. Role scope, location, compensation and any benefits will be stated only in a confirmed opportunity.</p></Reveal>
        </div>
      </section>

      <section id="general-application" className="bg-[#e9edf4] py-20 sm:py-28 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
          <SectionHeading eyebrow="General application" title="Show us how you think and make." copy="Choose your area of interest and share a relevant CV, portfolio or professional profile. Your application can be reviewed when a suitable opportunity is considered." />
          <Reveal><ApplicationForm /></Reveal>
        </div>
      </section>
    </>
  );
}
