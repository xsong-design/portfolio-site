import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import { CaseFacts } from "@/components/CaseFacts";
import { CaseToc } from "@/components/CaseToc";
import SectionDivider from "@/components/SectionDivider";
import { PremiereGate, StudyGate, WorkAccessBoot } from "@/components/PasswordGate";
import { CaseBack, OriginLink } from "@/components/CaseBack";
import { isListed } from "@/lib/projects";
import {
  getCompiledProject,
  getAdjacentProjects,
  getAllProjectSlugs,
} from "@/lib/content";
import { generateProjectMetadata, generateProjectJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

function MetaStack({
  label,
  primary,
  lines,
}: {
  label: string;
  primary: string;
  lines?: string[];
}) {
  return (
    <div className="py-4 sm:py-0">
      <span className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-text-muted block mb-2">
        {label}
      </span>
      <p className="text-sm text-text">{primary}</p>
      {lines?.length ? (
        <ul className="mt-3 space-y-1.5">
          {lines.map((line) => (
            <li key={line} className="text-sm leading-snug text-text-secondary">
              {line}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getCompiledProject(slug);
  if (!project) return {};

  return generateProjectMetadata({
    title: project.frontmatter.title,
    subtitle: project.frontmatter.subtitle,
    slug: project.frontmatter.slug,
    heroImage: project.frontmatter.heroImage,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await getCompiledProject(slug);
  if (!project || !isListed(slug)) notFound();

  const { prev, next } = getAdjacentProjects(slug);
  const { frontmatter, content } = project;

  const jsonLd = generateProjectJsonLd({
    title: frontmatter.title,
    description: frontmatter.subtitle,
    slug: frontmatter.slug,
    heroImage: frontmatter.heroImage,
  });

  const rest = (
    <>
      {frontmatter.header === "quad" ? (
        <div id="overview" className="scroll-mt-28">
          <SectionDivider label="Overview" />
        </div>
      ) : (
        <SectionDivider label="case study" />
      )}
      <section className="page-pad pb-12">
        <ScrollReveal>
          <div className="case-flow">{content}</div>
        </ScrollReveal>
      </section>
      {next && (
        <section className="page-pad py-[clamp(4rem,8vw,6rem)] mt-12 border-t border-border">
          <ScrollReveal>
            <p className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-text-muted mb-4">
              Next project
            </p>
            <OriginLink
              href={`/work/${next.frontmatter.slug}`}
              className="group inline-flex items-center gap-3 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-text hover:text-accent-text transition-colors duration-300"
            >
              {next.frontmatter.title}
              <span className="text-accent text-lg inline-block transition-transform duration-400 ease-smooth group-hover:translate-x-2">
                &rarr;
              </span>
            </OriginLink>
          </ScrollReveal>
        </section>
      )}
    </>
  );

  const premiere = Boolean(frontmatter.premiere);

  return (
    <>
    {premiere ? null : <WorkAccessBoot rest />}
    <main className="pt-32 pb-24">
      <CaseToc />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="case-measure">

      {/* Back link */}
      <div className="page-pad">
        <ScrollReveal>
          <CaseBack slug={slug} />
        </ScrollReveal>
      </div>

      {/* Hero */}
      <div className="page-pad mt-12">
        <ScrollReveal delay={0.1}>
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] uppercase text-accent-text mb-4">
            {frontmatter.company} &middot; {frontmatter.year}
          </p>
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-text max-w-4xl">
            {frontmatter.title}
          </h1>
          {frontmatter.header === "quad" ? null : (
            <p className="mt-6 text-[1.0625rem] leading-[1.75] text-text-secondary max-w-2xl">
              {frontmatter.subtitle}
            </p>
          )}
        </ScrollReveal>

        {frontmatter.header === "quad" ? null : (
          <ScrollReveal delay={0.2}>
            <div className="mt-8 divide-y divide-border border-t border-border sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-8 sm:divide-y-0 sm:border-t sm:pt-8 md:grid-cols-4">
              <MetaStack
                label="Role"
                primary={frontmatter.role}
                lines={frontmatter.roleDetails}
              />
              <MetaStack
                label="Team"
                primary={frontmatter.team}
                lines={frontmatter.teamPartners}
              />
              <MetaStack label="Timeline" primary={frontmatter.timeline} />
              <MetaStack label="Company" primary={frontmatter.company} />
            </div>
          </ScrollReveal>
        )}
      </div>

      {frontmatter.header === "quad" ? (
        <>
          <div className="page-pad mt-14">
            <ScrollReveal delay={0.2}>
              <CaseFacts slug={frontmatter.slug} part="stage" />
            </ScrollReveal>
          </div>
          <div id="glance" className="scroll-mt-28">
            <SectionDivider label="In One Glance" />
          </div>
          <div className="page-pad">
            <ScrollReveal>
              <CaseFacts slug={frontmatter.slug} part="pillars" />
            </ScrollReveal>
          </div>
        </>
      ) : null}
      {frontmatter.premiere ? (
        <PremiereGate until={Date.parse(frontmatter.premiere)} />
      ) : (
        <>
          <StudyGate eyebrow={frontmatter.company} />
          <div data-rest className="outline-none">{rest}</div>
        </>
      )}
      </div>
    </main>
    </>
  );
}
