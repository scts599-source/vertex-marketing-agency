import { Seo } from "../components/Layout";
import { ButtonLink, TextLink } from "../components/ui";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | Vertex Group" description="The requested page could not be found. Return to Vertex Group or explore performance and social media marketing." path="/404" />
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-ink pb-20 pt-32 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.12),transparent_55%)]" />
        <div className="absolute right-[-8%] top-[10%] font-display text-[45vw] leading-none tracking-[-0.1em] text-white/[0.025]">404</div>
        <div className="shell relative z-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red">Error / 404</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(3.4rem,8vw,8rem)] font-medium leading-[0.9] tracking-[-0.06em]">This path doesn’t lead forward.</h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/55">The page may have moved, or the address may be incomplete. The main routes are still right where they should be.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><ButtonLink to="/">Return Home</ButtonLink><ButtonLink to="/contact" variant="outline">Start a Project</ButtonLink></div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6"><TextLink to="/performance-marketing" className="text-white">Performance Marketing</TextLink><TextLink to="/social-media-marketing" className="text-white">Social Media Marketing</TextLink><TextLink to="/about" className="text-white">About Vertex</TextLink></div>
        </div>
      </section>
    </>
  );
}
