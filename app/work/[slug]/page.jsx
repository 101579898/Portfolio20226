// A project's own page. Gallery projects open here when clicked; Working On cards open
// the same case study as an overlay, and link here for sharing. One page is generated per
// project in data/site.js. "Next project" stays within the same section (Gallery or
// Working On), and the way back returns to that section.
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/work/CaseStudy";
import RememberCard from "@/components/work/RememberCard";
import CaseRail from "@/components/work/CaseRail";
import { projects } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: `${project.title} — Case file`, description: project.summary } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const working = project.section === "working";
  const group = projects.filter((p) => (p.section === "working") === working);
  const next = group[(group.indexOf(project) + 1) % group.length];
  const back = working ? { href: "/#working-on", label: "Back to working on" } : { href: "/#work", label: "Back to the gallery" };

  return (
    <div className="case-page" style={{ "--hue": project.hue }}>
      <RememberCard slug={slug} />
      <nav className="case-bar" aria-label="Project navigation">
        <Link className="btn" href={back.href}><span aria-hidden="true">←</span> {back.label}</Link>
        {next.slug !== slug ? (
          <Link className="btn ghost" href={`/work/${next.slug}/`}>Next project <span aria-hidden="true">→</span></Link>
        ) : null}
      </nav>
      <div className="case-layout">
        <CaseRail />
        <CaseStudy project={project} titleId="case-title" />
      </div>
      <nav className="case-end" aria-label="After this project">
        <Link className="btn" href={back.href}><span aria-hidden="true">←</span> {back.label}</Link>
        {next.slug !== slug ? (
          <Link className="btn ghost" href={`/work/${next.slug}/`}>Next: {next.title} <span aria-hidden="true">→</span></Link>
        ) : null}
      </nav>
    </div>
  );
}
