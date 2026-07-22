import { Reveal } from "./Reveal";

type Social = {
  name: string;
  handle: string;
  href: string;
  icon: React.ReactNode;
};

const iconCls = "h-4 w-4";

const GitHubIcon = (
  <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden>
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.7 5.38-5.27 5.67.41.35.77 1.05.77 2.12v3.14c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const LinkedInIcon = (
  <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.44a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const XIcon = (
  <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socials: Social[] = [
  {
    name: "GitHub",
    handle: "smiladinov",
    href: "https://github.com/smiladinov",
    icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    handle: "smiladinov",
    href: "https://www.linkedin.com/in/smiladinov",
    icon: LinkedInIcon,
  },
  {
    name: "X",
    handle: "@stmiladinovx",
    href: "https://x.com/stmiladinovx",
    icon: XIcon,
  },
];

type Project = {
  name: string;
  tag: string;
  role?: string;
  description: string;
  href: string;
  soon?: boolean;
};

const projects: Project[] = [
  {
    name: "DAISI",
    tag: "AI Platform",
    role: "Project Lead · AI Solutions Architect & Senior Fullstack Engineer",
    description:
      "Digital Bricks' AI-powered learning platform. It delivers hyper-personalised, role-based AI upskilling so teams can track progress and scale AI literacy across the whole organisation.",
    href: "https://www.digitalbricks.ai/daisi",
  },
  {
    name: "GhostClipper",
    tag: "SaaS · Founder",
    role: "Founder · Building end to end",
    description:
      "Launching soon. Turns reposted TikToks into content that reads as 100% original, so clippers can run accounts that quietly pull $500 to $5,000 each every month.",
    href: "#",
    soon: true,
  },
  {
    name: "RobinRocks",
    tag: "AI Product",
    role: "AI Developer & Senior Engineer · Built from scratch, full cycle",
    description:
      "AI assistant for commercial real-estate agents. It pulls from 18+ data sources and 230+ data points to auto-fill CRMs, write property descriptions, and wipe out roughly 30% of daily admin work.",
    href: "https://robinrocks.ai/",
  },
  {
    name: "Try&Tell Reels",
    tag: "UX Reels · Project Lead",
    role: "Project Lead · Sole Developer · AI Architecture & Engineering",
    description:
      "Backend-driven reel generator that turns raw UX-testing footage into branded highlight reels. Semantic transcript search, clip picking, subtitles, and music. I led it from zero to production.",
    href: "https://tryandtell.io",
  },
  {
    name: "BURGIR",
    tag: "Web3 · Solo Dev",
    role: "Sole Developer · Solana",
    description:
      "A Web3 token built purely on Solana. I was the only developer, end to end, and we pushed it to almost $600K market cap. One of my proudest career achievements.",
    href: "https://dexscreener.com/solana/udYKPxkor4AAQVwpEHuMbJMctX11bme8nNGjs2CDC4h",
  },
  {
    name: "KrausUSA",
    tag: "eCommerce · Magento",
    role: "Developer & Senior Engineer",
    description:
      "Hands-on engineering for Kraus USA's multi-million-dollar Magento storefront. Rebuilt broken flows, shipped pixel-perfect UI, and launched new features for a brand that partners with S&P 500 companies.",
    href: "https://www.kraususa.com",
  },
];

/* ---------- Page ---------- */

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top location bar */}
      <div className="animate-fade-in-up border-b border-neutral-900 bg-neutral-900">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center px-5 py-2.5 text-xs font-medium text-white">
          <span>🇳🇱 Amsterdam, Netherlands</span>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16">
        {/* letterhead */}
        <div className="animate-fade-in-up flex items-center gap-3 [animation-delay:80ms]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://avatars.githubusercontent.com/u/187542390?v=4"
            alt="Stefan Miladinović"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full border border-neutral-200 object-cover"
          />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-neutral-900">
              Stefan Miladinović
            </p>
            <p className="text-sm text-neutral-500">
              Senior Engineer ·{" "}
              <a
                href="https://digitalbricks.ai"
                target="_blank"
                rel="noreferrer"
                className="link-underline text-neutral-600"
              >
                DigitalBricks.ai
              </a>
            </p>
          </div>
        </div>

        {/* the hook */}
        <h1 className="animate-fade-in-up mt-8 sm:mt-10 max-w-3xl text-3xl leading-[1.1] sm:text-5xl sm:leading-[1.05] font-semibold tracking-tight text-neutral-900 [animation-delay:160ms]">
          Shipping since 16.
          <br />
          Property owner by 22.
          <br />
          $2M+ delivered and counting.
        </h1>

        <p className="animate-fade-in-up mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-500 [animation-delay:240ms]">
          I don&apos;t write code to look busy. I build systems that hold real
          money. Roughly{" "}
          <span className="font-medium text-neutral-900">$2M to $3M</span> in
          shipped value so far. If it doesn&apos;t create leverage, I&apos;m not
          interested.
        </p>

        <div className="animate-fade-in-up mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:320ms]">
          <div className="flex items-center gap-1">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={`${s.name}, ${s.handle}`}
                className="grid h-10 w-10 place-items-center rounded-full text-neutral-500 transition-all duration-200 hover:bg-neutral-900 hover:text-white hover:scale-110 active:scale-95"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto strip */}
      <section className="border-y border-neutral-200 bg-white">
        <Reveal>
          <p className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-6 sm:py-8 text-base sm:text-xl font-medium leading-snug tracking-tight text-neutral-400">
            <span className="text-neutral-900">Coding since 16.</span> First
            apartment at 22.{" "}
            <span className="text-neutral-900">~$2M to $3M shipped.</span> Six
            ventures shipped.{" "}
            <span className="text-neutral-900">
              Now leading AI at Digital Bricks.
            </span>
          </p>
        </Reveal>
      </section>

      {/* About */}
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <Reveal>
          <p className="text-sm font-medium text-neutral-400">The short version</p>
        </Reveal>
        <div className="mt-6 grid gap-x-14 gap-y-6 md:grid-cols-2 text-base leading-relaxed text-neutral-700">
          <Reveal delay={80}>
            <p>
              I started shipping code at 16, way before I knew it would pay the
              bills. By 22 that hustle turned into my first 862sqft apartment. I
              learned early that software is the cleanest leverage there is. Build
              it once, it keeps working while you sleep.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p>
              These days I&apos;m in the AI trenches at{" "}
              <a
                href="https://digitalbricks.ai"
                target="_blank"
                rel="noreferrer"
                className="link-underline font-medium text-neutral-900"
              >
                DigitalBricks.ai
              </a>
              , building things that actually move the number. I care about ROI,
              not resume lines. If it doesn&apos;t solve a real, high-stakes
              problem, it&apos;s just noise to me.
            </p>
          </Reveal>
          <Reveal delay={240} className="md:col-span-2">
            <p className="text-neutral-500">
              Off the keyboard? I&apos;m on the mat training MMA, or on a late
              night drive through the city in my Benz C300. Headlights, empty
              roads, head finally quiet.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Work / Projects */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                Things I&apos;ve actually shipped
              </h2>
              <p className="text-sm text-neutral-500">
                No filler. Each one solved a real problem.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 80}>
                <a
                  href={p.href}
                  target={p.href.startsWith("http") ? "_blank" : undefined}
                  rel={p.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group relative flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-neutral-900 hover:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.28)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm text-neutral-300">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-600">
                        {p.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 flex items-center gap-2 text-xl font-semibold tracking-tight text-neutral-900">
                      {p.name}
                    </h3>
                    {p.role && (
                      <p className="mt-1.5 text-xs font-medium text-neutral-400">
                        {p.role}
                      </p>
                    )}
                    <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-neutral-500">
                      {p.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900">
                    {p.href !== "#"
                      ? "Take a look"
                      : p.soon
                        ? "Coming soon"
                        : "Ask me about it"}
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      ↗
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200">
        <Reveal>
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-3 px-5 sm:px-8 py-8 text-sm text-neutral-500 sm:flex-row sm:items-center">
            <span>Usually up past midnight</span>
            <span>
              © {new Date().getFullYear()} Stefan Miladinović. Built by me.
            </span>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
