import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, PATH_SLUGS } from "../data";
import { OccupationMarquee, RotatingWord } from "../_components/pillar-hero-fx";
import { CtaCard as NewsletterBanner } from "../../../_components/CtaCard";
import { Info } from "lucide-react";

/** Hover/focus box above a career card: starting (10th pct) → experienced
 *  (90th pct) annual earnings. CSS-only so the page stays a server component. */
function WageRangeBox({
  start,
  experienced,
  bgClass,
}: {
  start: string;
  experienced: string;
  bgClass: string;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-x-4 bottom-full z-20 mb-3 translate-y-1 opacity-0 transition-all duration-200 ease-tnky group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 motion-reduce:transition-none"
    >
      <div className="rounded-lg bg-tnky-ink p-4 text-tnky-white shadow-tnky-3">
        <p className="font-display font-bold uppercase tracking-tag text-micro text-tnky-white/70">
          Annual wage range
        </p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <div>
            <p className="font-display font-tnky-black italic text-card-title leading-none">
              {start}
            </p>
            <p className="mt-1 text-micro text-tnky-white/70">Starting</p>
          </div>
          <div className="text-right">
            <p className="font-display font-tnky-black italic text-card-title leading-none">
              {experienced}
            </p>
            <p className="mt-1 text-micro text-tnky-white/70">Experienced</p>
          </div>
        </div>
        <div className="mt-3 h-1.5 rounded-pill bg-tnky-white/15">
          <div className={`h-full w-full rounded-pill ${bgClass} opacity-90`} />
        </div>
        <p className="mt-2 text-[0.6875rem] leading-snug text-tnky-white/60">
          10th to 90th percentile of annual earnings
        </p>
      </div>
      <div className="mx-auto h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-tnky-ink" />
    </div>
  );
}

export function generateStaticParams() {
  return PATH_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = PATHS[slug];
  if (!path) return {};
  return {
    title: `${path.name} — Career Path | Trades NKY`,
    description: path.blurb,
  };
}

export default async function PillarPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = PATHS[slug];
  if (!path) notFound();

  const Icon = path.icon;

  return (
    <main>
      {/* 1. Hero banner — full-bleed pillar color */}
      <section className={`${path.bgClass} text-tnky-white`}>
        <div className="max-w-content mx-auto px-4 py-8 sm:px-8 md:py-10">
          {/* Single non-wrapping flex row: icon + path name + rotating word.
              `flex-nowrap` + inherited `whitespace-nowrap` keep everything on
              one line at md+. Mobile (<md) drops to a smaller size and is
              allowed to wrap if the combined string is too long. */}
          {/* Single non-wrapping flex row: icon vertically centered with the
              path-name text. Rotating word may extend toward the right edge
              of the page — that's acceptable per spec; no max-w shrinks it. */}
          <div className="flex flex-nowrap items-center gap-3 whitespace-nowrap sm:gap-4">
            <Icon
              className="h-14 w-14 shrink-0 self-center md:h-20 md:w-20"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h1 className="flex min-w-0 flex-nowrap items-baseline gap-2 whitespace-nowrap font-display italic font-tnky-black leading-none text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              {/* inline-block + px-1 reserves ~4px each side for italic
                  glyph overhang on the path name's first/last letters. */}
              <span className="inline-block whitespace-nowrap px-1 uppercase text-tnky-white">
                {path.name}
              </span>
              <RotatingWord words={path.rotatingWords} />
            </h1>
          </div>
        </div>

        {/* Occupation marquee — base of the hero banner */}
        <div className="border-t border-tnky-white/15 py-4">
          <OccupationMarquee occupations={path.occupations} />
        </div>
      </section>

      {/* 2. Careers and wages */}
      <section className="bg-tnky-cream py-24">
        <div className="max-w-content mx-auto px-4 sm:px-8">
          <div className="mb-12 max-w-lead">
            <p className="mb-3 font-display font-extrabold uppercase text-eyebrow text-tnky-blue">
              Careers &amp; wages
            </p>
            <h2 className="font-display font-extrabold text-section">
              Where the {path.name} path leads
            </h2>
            <p className="mt-4 text-lead text-tnky-mute [text-wrap:pretty]">
              {path.blurb}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {path.careers.map((career) => (
              <article
                key={career.title}
                // Focusable when it has a range so keyboard and touch users
                // can open the wage box too (tap focuses it on mobile).
                tabIndex={career.wageRange ? 0 : undefined}
                className="group relative flex h-full flex-col rounded-lg border border-tnky-edge bg-tnky-white p-6 shadow-tnky-2 transition-shadow duration-200 ease-tnky hover:z-10 hover:shadow-tnky-3 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnky-blue focus-visible:ring-offset-2"
              >
                <h3 className="font-display font-extrabold leading-tight text-card-title text-tnky-ink">
                  {career.title}
                </h3>
                <p className="mt-3 flex items-center gap-1.5 font-display font-bold uppercase tracking-tag text-micro text-tnky-mute">
                  Mean annual wage
                  {career.wageRange && (
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </p>
                <p
                  className={`mt-0.5 font-display font-tnky-black italic text-stat-md ${path.textClass}`}
                >
                  {career.wage}
                </p>
                <p className="mt-3 text-small leading-relaxed text-tnky-mute [text-wrap:pretty]">
                  {career.description}
                </p>

                {career.wageRange && (
                  <WageRangeBox
                    start={career.wageRange.start}
                    experienced={career.wageRange.experienced}
                    bgClass={path.bgClass}
                  />
                )}
              </article>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-mini leading-relaxed text-tnky-mute [text-wrap:pretty]">
            <span className="font-bold text-tnky-ink">Mean Annual Wage:</span>{" "}
            The average amount workers in this career earn each year. Hover
            over (or tap) a career to see the range from starting pay (10th
            percentile) to experienced earnings (90th percentile). Your pay may
            be higher or lower depending on your experience, certifications,
            employer, location, and overtime opportunities.
          </p>
        </div>
      </section>

      {/* 3. Open roles + employers — pillar-colored stat band. Counts and
          company names are client-provided (Pillars + Data). */}
      <section className={`${path.bgClass} text-tnky-white py-band`}>
        <div className="max-w-content mx-auto px-4 sm:px-8">
          <p className="mb-8 text-center font-display font-extrabold uppercase text-eyebrow text-tnky-white/80">
            Open roles right now
          </p>
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8 text-center sm:grid-cols-2 sm:gap-6">
            {[
              { value: path.openRoles.nky, label: "Open roles in Northern Kentucky" },
              { value: path.openRoles.ky, label: "Open roles across Kentucky" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display font-tnky-black italic text-stat-xl leading-none">
                  {s.value}
                </p>
                <p className="mx-auto mt-3 max-w-xs text-body text-tnky-white/85 [text-wrap:pretty]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-tnky-white/15 pt-10 text-center">
            <p className="mb-5 font-display font-extrabold uppercase text-eyebrow text-tnky-white/80">
              Companies in this industry in Northern Kentucky
            </p>
            {path.companies.length > 0 ? (
              <ul className="flex flex-wrap items-center justify-center gap-3">
                {path.companies.map((c) => (
                  <li
                    key={c}
                    className="rounded-pill border border-tnky-white/30 bg-tnky-white/10 px-5 py-2 font-display font-bold text-button text-tnky-white"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-body text-tnky-white/60">Coming soon</p>
            )}
          </div>
        </div>
      </section>

      {/* 4. Data source — covers the wage and open-role figures above. */}
      <section className="bg-tnky-cream">
        <div className="max-w-content mx-auto px-4 py-6 sm:px-8">
          <p className="text-center text-mini font-medium leading-relaxed text-tnky-mute [text-wrap:pretty]">
            Source: Wage figures are from Lightcast
            {path.careers.some((c) => !c.wageRange) &&
              " (where Lightcast data is unavailable, from KYSTATS)"}
            . Job numbers are from the State of Kentucky, via the Kentucky
            Center for Statistics (KYSTATS):{" "}
            <a
              href="https://kystats.ky.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-tnky-blue underline underline-offset-4 transition-colors duration-150 hover:text-tnky-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnky-blue focus-visible:ring-offset-2"
            >
              kystats.ky.gov
            </a>
          </p>
        </div>
      </section>

      <NewsletterBanner />
    </main>
  );
}
