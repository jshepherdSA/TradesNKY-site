import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  Zap,
} from "lucide-react";
import { FadeInSection } from "../../_components/fade-in-section";
import { CtaCard as NewsletterBanner } from "../../_components/CtaCard";
import { PATHS } from "../../students/pillars/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "skill UP | Trades NKY",
  description:
    "skill UP is a one-day career exploration fair where Northern Kentucky middle school students step into real careers in the essential trades — presented by TradesNKY and Allied Construction Industries.",
};

// Content sources:
// - skilluptrades.org (Home, For Students & Families, For Schools, Become an
//   Exhibitor, Contact), copied Dec 2026. Brand casing normalized to this
//   site's style: "skill UP" mid-sentence, "Skill UP" at sentence start.
// - The April 24, 2026 skill UP press release (2026 recap + quote).
// TODO(client): the 2026 stats match the What is TradesNKY page; the press
// release instead reports 1,150 students and 43 employers — confirm.

const REGISTER_STUDENTS_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdsdCZcOjSvc_alWusrGd3qxiYjv2FIy8H-Y8JOgYURRLSMDQ/viewform?usp=preview";
const APPLY_TO_EXHIBIT_URL = "https://forms.office.com/r/ic19vSrzrW";
const FAMILY_INFO_MAILTO =
  "mailto:skillup@aci-construction.org?subject=skillUP%20Info%20Request&body=Hi!%20I%27m%20a%20student%20or%20family%20member%20of%20a%20student%20and%20am%20interested%20in%20knowing%20how%20my%20child%20can%20attend%20skill%20UP.%20I%20understand%20that%20students%20must%20be%20registered%20through%20their%20school%2C%20and%20I%27d%20like%20to%20provide%20our%20school%20more%20information.";
const CONTACT_EMAIL = "bcousins@aci-construction.org";

const JUMP_LINKS = [
  { href: "#students-families", label: "Students & Families" },
  { href: "#schools", label: "Schools" },
  { href: "#exhibitors", label: "Exhibitors" },
  { href: "#contact", label: "Contact" },
];

const STATS: { value: string; label: string }[] = [
  { value: "1,051", label: "students attended" },
  { value: "45+", label: "exhibitors" },
  { value: "20+", label: "trade sectors" },
];

// The five essential trade areas represented at skill UP (from the For
// Schools and Become an Exhibitor pages).
const TRADE_AREAS: { slug: string; items: string[] }[] = [
  {
    slug: "build",
    items: ["Design/Engineer", "Construction", "Plumbing", "Electrical", "HVAC"],
  },
  {
    slug: "make",
    items: ["Manufacturing", "Machining", "Robotics", "Fabrication", "Welding"],
  },
  { slug: "move", items: ["Logistics", "Transportation", "Supply Chain"] },
  {
    slug: "power",
    items: ["Energy", "Utilities", "Environmental Systems", "Lineman"],
  },
  {
    slug: "protect",
    items: [
      "Facility Operations",
      "Public Safety",
      "Community Infrastructure",
      "Cybersecurity",
      "Disaster Response",
    ],
  },
];

const EXHIBITOR_FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "What is the cost to exhibit?",
    a: (
      <>
        <p>
          There are no fees to exhibit. The investment in your student
          experience, along with the time of your staff and leadership shows a
          commitment and support that we appreciate.
        </p>
        <p>
          Thanks to the generous support of the Spirit of Construction
          Foundation and BE NKY, we are able to waive all exhibitor fees.
        </p>
      </>
    ),
  },
  {
    q: "What activity should we do as an exhibitor?",
    a: "Your interactive exhibit should be fun, age-appropriate for middle school students, easy to understand, and quick to join.",
  },
  {
    q: "Can we do a demonstration?",
    a: "Safety demonstrations or professionally led explanations can be a good way to begin your activity, but the students should be involved, not just observing.",
  },
  {
    q: "What size are the exhibit areas?",
    a: "10’ x 20’ is the standard size, with an 8 ft table included. However, if you need more space or have special requirements, please let us know and we will work with you.",
  },
  {
    q: "How long should my activity take?",
    a: "Aim for 12–15-minute activities.",
  },
  {
    q: "What size student groups will be coming through?",
    a: "Groups will be approximately 10 students and a chaperone.",
  },
  {
    q: "May I request to be adjacent to another exhibitor?",
    a: "Yes, we’ll do our best to accommodate requests, but we cannot make guarantees.",
  },
  {
    q: "How many staff members may I bring?",
    a: (
      <>
        <p>
          You may bring up to 6 staff members, or rotate staff through during
          the day.
        </p>
        <p className="italic">
          Note: all adults on campus will need to be registered with event
          staff prior to the event.
        </p>
      </>
    ),
  },
  {
    q: "What can we hand out to students?",
    a: "Small, branded items may be given to students (they will have an event bag). We discourage handing out food or candy.",
  },
];

const PARTNERS: { role: string; name: string; website: string }[] = [
  {
    role: "Co-presenter",
    name: "Allied Construction Industries",
    website: "https://aci-web.com/",
  },
  {
    role: "Host campus",
    name: "Gateway Community & Technical College",
    website: "https://gateway.kctcs.edu/index.aspx",
  },
  {
    role: "Supported by",
    name: "Spirit of Construction Foundation",
    website: "https://www.spiritofconstruction.org/",
  },
  {
    role: "Supported by",
    name: "BE NKY Growth Partnership",
    website: "https://be-nky.com/",
  },
];

// ── Shared styles & helpers ─────────────────────────────────────────

const BTN_PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-pill bg-tnky-safety px-7 py-3.5 font-display font-bold text-button text-tnky-safety-ink shadow-tnky-safety transition-all duration-200 ease-tnky hover:-translate-y-px hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnky-blue focus-visible:ring-offset-2";

const PROSE =
  "text-body font-medium leading-relaxed text-tnky-ink [text-wrap:pretty]";

function SectionHeading({
  children,
  eyebrow,
  light = false,
}: {
  children: ReactNode;
  eyebrow?: string;
  light?: boolean;
}) {
  return (
    <div>
      {eyebrow && (
        <p
          className={cn(
            "font-display font-extrabold uppercase tracking-tag text-eyebrow",
            light ? "text-tnky-safety" : "text-tnky-blue",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display italic font-extrabold text-3xl md:text-4xl [text-wrap:balance]",
          eyebrow && "mt-2",
          light ? "text-tnky-white" : "text-tnky-ink",
        )}
      >
        {children}
      </h2>
      <div
        aria-hidden="true"
        className="mt-4 h-[3px] w-14 rounded-full bg-tnky-safety"
      />
    </div>
  );
}

function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-display italic font-extrabold text-card-title text-tnky-ink [text-wrap:balance]">
      {children}
    </h3>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-body font-medium leading-relaxed text-tnky-ink"
        >
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tnky-safety text-tnky-safety-ink">
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ExternalButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={BTN_PRIMARY}
    >
      {children}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function SkillUpPage() {
  return (
    <main className="bg-tnky-cream">
      {/* ── HERO ────────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-tnky-blue">
        <Image
          src="/images/DSC_0087.JPG"
          alt="Middle school students in hard hats gather around a hands-on exhibit at skill UP"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-tnky-blue/95 via-tnky-blue/85 to-tnky-blue/30"
        />
        <div className="relative z-10 max-w-content mx-auto w-full px-4 pb-16 pt-[calc(var(--nav-h,64px)+3rem)] sm:px-8 md:pb-20 md:pt-[calc(var(--nav-h,64px)+5rem)]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-pill bg-tnky-safety px-4 py-1.5 font-display font-bold uppercase tracking-label text-mini text-tnky-safety-ink">
              <Zap className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Explore the Essential Trades
            </span>
            <h1 className="mt-6">
              <Image
                src="/brand/skillup-logowhite.png"
                alt="skill UP"
                width={2939}
                height={2117}
                quality={100}
                priority
                className="h-32 w-auto md:h-44"
              />
            </h1>
            <div
              aria-hidden="true"
              className="mt-6 h-1 w-20 rounded-full bg-tnky-safety"
            />
            <p className="mt-6 font-display italic font-extrabold text-h3 leading-tight text-tnky-white [text-wrap:balance]">
              Skill UP is where exploration becomes real.
            </p>
            <p className="mt-4 max-w-lead text-lead font-medium text-tnky-white/90 [text-wrap:pretty]">
              Through interactive exhibits and employer-led experiences,
              students discover the skills, training, and opportunities that
              shape their future.
            </p>
            <p className="mt-4 font-display font-bold uppercase tracking-label text-mini text-tnky-safety">
              Curiosity → Careers
            </p>
          </div>

          {/* In-page jump links to each audience section. */}
          <nav aria-label="On this page" className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {JUMP_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex rounded-pill border border-tnky-white/40 px-4 py-2 font-display font-bold text-small text-tnky-white transition-colors hover:bg-tnky-white hover:text-tnky-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnky-safety"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* ── WHAT IS SKILL UP ────────────────────────────────────── */}
      <FadeInSection className="bg-tnky-white">
        <div className="max-w-content mx-auto grid grid-cols-1 gap-10 px-4 py-16 sm:px-8 md:py-20 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="A One-Day Adventure Into Real-World Careers">
              Try it. Build it. Discover your future.
            </SectionHeading>
            <div className={cn("mt-6 space-y-4", PROSE)}>
              <p className="font-bold">
                Created to give students access to rewarding, in-demand careers
                that power our region.
              </p>
              <p>
                skill UP is a one-day exploration fair where middle school
                students get to <strong>step into real careers</strong> and try
                interactive activities led by professionals who do this work
                every day.
              </p>
              <p>This isn&rsquo;t about sitting and listening.</p>
              <p>
                It&rsquo;s about{" "}
                <strong>touching, building, testing, and asking questions</strong>{" "}
                — discovering career paths you may not have known existed.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-4 border-tnky-safety bg-tnky-ink shadow-tnky-2">
              <video
                className="h-full w-full object-cover"
                controls
                playsInline
                preload="metadata"
                poster="/images/skillup-poster.jpg"
              >
                <source src="/videos/skillup.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>

        <div className="max-w-content mx-auto px-4 pb-16 sm:px-8 md:pb-20">
          <div className="rounded-2xl border border-tnky-edge bg-tnky-cream p-6 shadow-tnky-1 md:p-10">
            <SubHeading>What is Skill UP?</SubHeading>
            <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
              <div className={PROSE}>
                <p>
                  skill UP introduces students to{" "}
                  <strong>essential, in-demand careers</strong> that help build
                  and power our communities — from construction and skilled
                  trades to logistics, engineering, and manufacturing.
                </p>
                <p className="mt-4">
                  There&rsquo;s no pressure to &ldquo;choose a career.&rdquo;
                  This is about{" "}
                  <strong>exploring what&rsquo;s possible</strong>.
                </p>
              </div>
              <div>
                <p className="font-display font-bold text-body text-tnky-ink">
                  At skill UP, students can:
                </p>
                <CheckList
                  items={[
                    "Try interactive activities",
                    "Talk directly with industry professionals",
                    "Learn how interests in math, science, problem-solving, and creativity connect to real jobs",
                    "See multiple career paths — college, technical training, apprenticeships, and beyond",
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* ── ESSENTIAL TRADES ────────────────────────────────────── */}
      <FadeInSection className="bg-tnky-cream">
        <div className="max-w-content mx-auto px-4 py-16 sm:px-8 md:py-20">
          <SectionHeading eyebrow="Five Essential Trade Areas">
            The Essential Trades at skill UP
          </SectionHeading>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {TRADE_AREAS.map(({ slug, items }) => {
              const p = PATHS[slug];
              const Icon = p.icon;
              return (
                <div
                  key={slug}
                  className={cn(
                    "flex flex-col rounded-2xl p-6 text-tnky-white shadow-tnky-2",
                    p.bgClass,
                  )}
                >
                  <Icon
                    className="h-9 w-9"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display italic font-tnky-black uppercase leading-none text-h4 text-tnky-white">
                    {p.name}
                  </h3>
                  <ul className="mt-3 space-y-1 text-small font-medium text-tnky-white/90">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </FadeInSection>

      {/* ── SKILL UP 2026 RECAP ─────────────────────────────────── */}
      <FadeInSection className="bg-tnky-blue">
        <div className="max-w-content mx-auto px-4 py-16 sm:px-8 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading eyebrow="skill UP 2026" light>
                A Day of Discovery at Gateway
              </SectionHeading>

              <ul className="mt-6 space-y-3 text-body font-medium text-tnky-white/90">
                <li className="flex items-start gap-3">
                  <CalendarDays
                    className="mt-0.5 h-5 w-5 shrink-0 text-tnky-safety"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  April 16, 2026
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-tnky-safety"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  Gateway Community &amp; Technical College, Boone Campus,
                  Florence, KY
                </li>
              </ul>

              <dl className="mt-10 grid grid-cols-3 gap-6">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <dt className="font-display font-tnky-black text-stat-lg leading-none text-tnky-white">
                      {s.value}
                    </dt>
                    <dd className="mt-1 text-small font-medium text-tnky-white/70">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <Link
                href="/insights/skillup-career-fair-gateway"
                className="mt-10 inline-flex items-center gap-2 font-display font-bold text-button text-tnky-safety underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnky-white focus-visible:ring-offset-2 focus-visible:ring-offset-tnky-blue"
              >
                Read the full 2026 recap
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border-4 border-tnky-safety shadow-tnky-2 lg:self-center">
              <Image
                src="/images/DSC_0101.JPG"
                alt="Students work through a hands-on electrical demonstration with an industry professional at skill UP"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* ── FOR STUDENTS & FAMILIES ─────────────────────────────── */}
      <FadeInSection className="bg-tnky-white">
        <div
          id="students-families"
          className="max-w-content mx-auto scroll-mt-[var(--nav-h,64px)] px-4 py-16 sm:px-8 md:py-20"
        >
          <SectionHeading eyebrow="For Students & Families">
            Why Skill UP Matters
          </SectionHeading>
          <p className={cn("mt-6 max-w-3xl", PROSE)}>
            Many rewarding, high-paying careers don&rsquo;t always get the
            spotlight — especially at the middle school level.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <SubHeading>skill UP helps students:</SubHeading>
              <CheckList
                items={[
                  "Discover careers they may never have heard of",
                  "Understand how school connects to real-world opportunities",
                  "Build confidence by trying something new",
                  "See successful adults who started just like them",
                ]}
              />
            </div>
            <div>
              <SubHeading>
                For families, skill UP offers early exposure to:
              </SubHeading>
              <CheckList
                items={[
                  "Career paths that are in high demand",
                  "Options that don’t require four-year college degrees",
                  "Opportunities available right here in our region",
                ]}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-tnky-cream p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <p className={cn("max-w-2xl", PROSE)}>
              Students attend skill UP through their school. Want your child to
              take part? Request more information and we&rsquo;ll help you
              connect with your school.
            </p>
            <a
              href={FAMILY_INFO_MAILTO}
              className={cn(BTN_PRIMARY, "shrink-0")}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Request More Information
            </a>
          </div>
        </div>
      </FadeInSection>

      {/* ── FOR SCHOOLS ─────────────────────────────────────────── */}
      <FadeInSection className="bg-tnky-cream">
        <div
          id="schools"
          className="max-w-content mx-auto scroll-mt-[var(--nav-h,64px)] px-4 py-16 sm:px-8 md:py-20"
        >
          <SectionHeading eyebrow="For Schools">
            Welcome, Educators
          </SectionHeading>
          <div className={cn("mt-6 max-w-3xl space-y-4", PROSE)}>
            <p className="font-bold">
              Help Students Explore Real Careers Through Experience-Based
              Learning
            </p>
            <p>
              Today&rsquo;s students want learning that feels{" "}
              <strong>relevant, real, and connected to their interests</strong>{" "}
              — and educators are being asked to provide career exploration
              opportunities earlier than ever.
            </p>
            <p>
              <strong>TradesNKY</strong> and{" "}
              <strong>Allied Construction Industries (ACI)</strong> have
              partnered to produce skill UP, giving students the chance to
              explore essential trades, discover career pathways they may not
              have considered, and connect what they learn in school to the real
              world.
            </p>
          </div>
          <div className="mt-8">
            <ExternalButton href={REGISTER_STUDENTS_URL}>
              Register Your Students
            </ExternalButton>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-tnky-edge bg-tnky-white p-6 shadow-tnky-1 md:p-8">
              <SubHeading>Why Skill UP Matters for Students</SubHeading>
              <p className={cn("mt-4", PROSE)}>
                As you know, middle school is a critical time. Students are
                beginning to form opinions about:
              </p>
              <CheckList
                items={[
                  "what they’re good at",
                  "what they enjoy",
                  "what their future could look like",
                ]}
              />
              <p className={cn("mt-6", PROSE)}>
                skill UP helps students make those connections in a way that is
                engaging and memorable — by putting them{" "}
                <strong>in the action</strong>, not just in the audience.
              </p>
              <p className="mt-6 font-display font-bold text-body text-tnky-ink">
                At skill UP, students can:
              </p>
              <CheckList
                items={[
                  "explore careers through interactive exhibits",
                  "engage with real equipment, tools, and demonstrations",
                  "ask questions directly to industry pros",
                  "learn that there are multiple paths to success — not just one",
                ]}
              />
            </div>

            <div className="rounded-2xl border border-tnky-edge bg-tnky-white p-6 shadow-tnky-1 md:p-8">
              <SubHeading>
                Experience-Based Learning That Sparks Curiosity
              </SubHeading>
              <p className={cn("mt-4", PROSE)}>
                skill UP is designed to support the kind of learning that
                students respond to best:{" "}
                <strong>
                  interactive, high-interest, and built around discovery.
                </strong>
              </p>
              <p className={cn("mt-6", PROSE)}>
                Instead of just hearing about careers, students get to:
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {[
                  "try things",
                  "see things",
                  "build things",
                  "solve challenges",
                  "make connections",
                ].map((t) => (
                  <li
                    key={t}
                    className="rounded-pill bg-tnky-blue px-4 py-1.5 font-display font-bold text-small text-tnky-white"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className={cn("mt-6", PROSE)}>
                This type of experience-based learning strengthens student
                engagement because it connects career exploration to:
              </p>
              <CheckList
                items={[
                  "STEM concepts",
                  "problem solving",
                  "teamwork and communication",
                ]}
              />
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* ── QUOTE ───────────────────────────────────────────────── */}
      <FadeInSection className="bg-tnky-blue">
        <figure className="max-w-content mx-auto px-4 py-16 sm:px-8 md:py-20">
          <blockquote className="mx-auto max-w-3xl text-center font-display italic font-extrabold text-2xl leading-snug text-tnky-white md:text-3xl [text-wrap:balance]">
            &ldquo;Skill UP wasn&rsquo;t just an event, it was a spark.&rdquo;
          </blockquote>
          <p className="mx-auto mt-6 max-w-2xl text-center text-body font-medium leading-relaxed text-tnky-white/80 [text-wrap:pretty]">
            &ldquo;From the moment the students walked off the bus, you could
            see curiosity turn into confidence as students leaned in, asked
            questions, tried new skills, and discovered paths they had never
            imagined.&rdquo;
          </p>
          <figcaption className="mt-6 text-center">
            <span className="font-display font-extrabold text-body text-tnky-safety">
              Sara Bray
            </span>
            <span className="text-small font-medium text-tnky-white/70">
              {" "}
              — Co-Founder, TradesNKY
            </span>
          </figcaption>
        </figure>
      </FadeInSection>

      {/* ── FOR EXHIBITORS ──────────────────────────────────────── */}
      <FadeInSection className="bg-tnky-white">
        <div
          id="exhibitors"
          className="max-w-content mx-auto scroll-mt-[var(--nav-h,64px)] px-4 py-16 sm:px-8 md:py-20"
        >
          <SectionHeading eyebrow="Make an Impact as an Exhibitor">
            Apply to Exhibit at Skill UP
          </SectionHeading>
          <div className={cn("mt-6 max-w-3xl space-y-4", PROSE)}>
            <p className="font-bold">
              Create an Interactive Experience Students Will Remember
            </p>
            <p>
              skill UP is a large-scale, industry-led career exploration event
              for <strong>Northern Kentucky middle school students</strong> —
              made possible through an{" "}
              <strong>Allied Construction Industries (ACI)</strong> and{" "}
              <strong>TradesNKY</strong> partnership.
            </p>
            <p>
              We invite companies and organizations in the essential trades to{" "}
              <strong>apply to exhibit</strong> by proposing an{" "}
              <strong>interactive, experience-based activity</strong>{" "}
              that will capture students&rsquo; attention and introduce them to real
              career pathways in an engaging way.
            </p>
          </div>
          <div className="mt-8">
            <ExternalButton href={APPLY_TO_EXHIBIT_URL}>
              Apply to Exhibit Here
            </ExternalButton>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-tnky-edge bg-tnky-cream p-6 shadow-tnky-1 md:p-8">
              <SubHeading>Exhibitor Selection</SubHeading>
              <p className={cn("mt-4", PROSE)}>
                Exhibitor participation is <strong>application-based</strong>.
                Exhibitors will be selected to ensure the event delivers the
                highest-value student experience and includes a strong mix of
                industries.
              </p>
              <p className="mt-6 font-display font-bold text-body text-tnky-ink">
                We&rsquo;re looking for activities that are:
              </p>
              <CheckList
                items={[
                  "engaging for middle school students",
                  "easy to understand and quick to join",
                  "interactive, experience-based, and safe",
                  "led by professionals who can encourage participation and answer questions",
                  "designed to keep students involved (not just observing)",
                ]}
              />
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-tnky-edge bg-tnky-cream p-6 shadow-tnky-1 md:p-8">
                <SubHeading>What to Expect</SubHeading>
                <p className={cn("mt-4", PROSE)}>
                  Selected exhibitors can expect:
                </p>
                <CheckList
                  items={[
                    "structured student rotations — 12–15 mins each",
                    "dedicated space for your activity",
                    "high participation and strong engagement",
                    "on-site support from TradesNKY + ACI staff",
                  ]}
                />
              </div>
              <div className="rounded-2xl bg-tnky-blue p-6 text-tnky-white shadow-tnky-2 md:p-8">
                <h3 className="font-display italic font-extrabold text-card-title text-tnky-white">
                  Ready to Exhibit?
                </h3>
                <p className="mt-3 text-body font-medium leading-relaxed text-tnky-white/85 [text-wrap:pretty]">
                  If your organization is ready to create an engaging experience
                  students will remember, we&rsquo;d love to help.
                </p>
                <div className="mt-6">
                  <ExternalButton href={APPLY_TO_EXHIBIT_URL}>
                    Apply to Exhibit Here
                  </ExternalButton>
                </div>
              </div>
            </div>
          </div>

          {/* Exhibitor FAQ — native disclosure widgets, no JS needed. */}
          <div className="mt-14">
            <SubHeading>Frequently Asked Questions</SubHeading>
            <div className="mt-6 divide-y divide-tnky-edge rounded-2xl border border-tnky-edge bg-tnky-white shadow-tnky-1">
              {EXHIBITOR_FAQ.map(({ q, a }) => (
                <details key={q} className="group px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display font-bold text-body text-tnky-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnky-blue [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-tnky-blue transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="space-y-3 pb-5 text-body font-medium leading-relaxed text-tnky-mute [text-wrap:pretty]">
                    {typeof a === "string" ? <p>{a}</p> : a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* ── PARTNERS ────────────────────────────────────────────── */}
      <FadeInSection className="bg-tnky-cream">
        <div className="max-w-content mx-auto px-4 py-16 sm:px-8 md:py-20">
          <SectionHeading eyebrow="Partners">
            A Partnership Between TradesNKY and ACI
          </SectionHeading>
          <p className={cn("mt-6 max-w-3xl", PROSE)}>
            skill UP is developed by TradesNKY and Allied Construction
            Industries to give young people line of sight and access to
            rewarding careers in the skilled trades — and to build a strong
            pipeline of talent for the region&apos;s employers.
          </p>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNERS.map((p) => (
              <li key={p.name}>
                <a
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-xl border border-tnky-edge bg-tnky-white p-5 shadow-tnky-1 transition-all duration-200 ease-tnky motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnky-blue focus-visible:ring-offset-2"
                >
                  <span className="font-display font-bold uppercase tracking-label text-mini text-tnky-blue">
                    {p.role}
                  </span>
                  <span className="mt-2 flex-1 font-display font-extrabold text-body text-tnky-ink [text-wrap:balance]">
                    {p.name}
                  </span>
                  <ArrowUpRight
                    className="mt-4 h-4 w-4 text-tnky-mute transition-colors group-hover:text-tnky-blue"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </FadeInSection>

      {/* ── CONTACT ─────────────────────────────────────────────── */}
      <FadeInSection className="bg-tnky-white">
        <div
          id="contact"
          className="max-w-content mx-auto grid scroll-mt-[var(--nav-h,64px)] grid-cols-1 gap-8 px-4 py-16 sm:px-8 md:grid-cols-2 md:items-center md:py-20"
        >
          <div>
            <SectionHeading eyebrow="Contact">
              Questions About skill UP?
            </SectionHeading>
            <p className={cn("mt-6 max-w-xl", PROSE)}>
              We&rsquo;re happy to answer questions about skill UP, connect with
              your school, or provide more information about this event.
            </p>
          </div>
          <div className="rounded-2xl border border-tnky-edge bg-tnky-cream p-6 shadow-tnky-1 md:p-8">
            <p className="font-display font-extrabold text-card-title text-tnky-ink">
              Brittney Cousins
            </p>
            <p className="mt-1 text-body font-medium text-tnky-mute">
              Director, Workforce Solutions
              <br />
              Allied Construction Industries
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 font-display font-bold text-button text-tnky-blue underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tnky-blue"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </FadeInSection>

      <NewsletterBanner />
    </main>
  );
}
