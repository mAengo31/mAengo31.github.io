import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Palette } from "@/components/palette";
import { Clock, CopyEmail, Spotlight } from "@/components/bits";
import { also, now, record, site } from "@/lib/data";

const nav = [
  ["Now", "now"],
  ["About", "about"],
  ["Work", "work"],
  ["Record", "record"],
  ["Contact", "contact"],
];

const facts = [
  ["Based in", "Seoul & San Francisco"],
  ["Studying", "Physics, SNU"],
  ["Also known as", "Mingeon Kim · 김민건"],
  ["Into", "Trading, video, languages"],
];

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
      <span className="text-sun">{n}</span> / {children}
    </p>
  );
}

const external = (href: string) => (href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" });

export default function Home() {
  return (
    <>
      <a href="#now" className="skip">
        Skip to content
      </a>
      <Spotlight />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md">
        <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
          <a href="#top" className="font-serif text-3xl italic leading-none" aria-label="Edward Kim, back to top">
            ek<span className="text-sun">.</span>
          </a>
          <div className="flex items-center gap-8">
            <ul className="hidden gap-8 font-mono text-xs md:flex">
              {nav.map(([label, id]) => (
                <li key={id}>
                  <a href={`#${id}`} className="u text-dim hover:text-paper">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <Palette />
          </div>
        </nav>
      </header>

      <main>
        <Hero />

        <section id="now" className="sec">
          <div className="wrap">
            <Label n="01">Now</Label>
            <h2 className="h2 mt-6">
              What I&apos;m <em className="text-sun">building.</em>
            </h2>
            <div className="mt-14 grid gap-4 lg:grid-cols-2">
              {now.map((r) => (
                <article key={r.org} className="card md:p-10">
                  <p className="flex justify-between font-mono text-xs">
                    <span className="text-sun">{r.role}</span>
                    <span className="text-mute">{r.period}</span>
                  </p>
                  <h3 className="mt-12 font-serif text-[clamp(3.5rem,6vw,5.5rem)] leading-none">
                    <a href={r.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 focus-visible:outline-none">
                      {r.org}
                    </a>
                  </h3>
                  <p className="mt-5 font-serif text-2xl leading-snug text-paper md:text-3xl">{r.pitch}</p>
                  <p className="mt-5 leading-relaxed text-dim">{r.body}</p>
                  <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Stack">
                    {r.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-mute">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto pt-10 font-mono text-xs text-paper">
                    {r.domain} <span className="arrow">↗</span>
                  </p>
                </article>
              ))}
            </div>
            <ul className="mt-4 grid gap-4 md:grid-cols-3">
              {also.map((a) => (
                <li key={a.title}>
                  <article className="card !p-6">
                    <h3 className="font-serif text-2xl leading-tight">
                      {a.href ? (
                        <a href={a.href} {...external(a.href)} className="after:absolute after:inset-0 focus-visible:outline-none">
                          {a.title} <span className="arrow font-mono text-sm text-mute">↗</span>
                        </a>
                      ) : (
                        a.title
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-dim">{a.detail}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="sec">
          <div className="wrap grid items-center gap-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="photo aspect-square overflow-hidden rounded-2xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portrait.jpg"
                alt="Edward Kim at a lookout at sunset"
                width={640}
                height={640}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <Label n="02">About</Label>
              <h2 className="h2 mt-6">
                Hi, I&apos;m <em className="text-sun">Edward.</em>
              </h2>
              <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-dim">
                <p>
                  I&apos;m a founding engineer at Causality and the founder of Proreus, and I study physics at Seoul
                  National University. I split my time between Seoul and San Francisco, where I joined The Residency
                  in 2026.
                </p>
                <p>
                  I started out making games. In 2019 I founded Studio BIC, and our game GENERATION won the Grand
                  Prize and the Minister of Culture, Sports and Tourism Award at the 2021 Global Indie Game
                  Development Competition. Since then I&apos;ve built the data pipeline for SNU&apos;s MathSpeech,
                  founded Seequence Studio and its open-source editor Gausian, judged two national-security
                  hackathons, and joined the Forbes Technology Council. I&apos;m also an alumnus of SNUSV.net,
                  SNU&apos;s student venture network.
                </p>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">{k}</dt>
                    <dd className="mt-1.5 text-paper">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="work" className="sec">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Label n="03">Work</Label>
                <h2 className="h2 mt-6">
                  Things I&apos;ve <em className="text-sun">built.</em>
                </h2>
              </div>
              <p className="max-w-sm text-dim">
                Research, open source and side projects, from ARC-AGI puzzles to Jetson boards to poker night.
              </p>
            </div>
            <Work />
          </div>
        </section>

        <section id="record" className="sec">
          <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="self-start lg:sticky lg:top-28">
              <Label n="04">Record</Label>
              <h2 className="h2 mt-6">
                On the <em className="text-sun">record.</em>
              </h2>
              <p className="mt-8 max-w-sm text-dim">
                Judging, talks, awards and milestones, newest first. Two of the judging seats were at
                national-security hackathons in Seoul.
              </p>
            </div>
            <ol className="border-t border-line">
              {record.map((r) => {
                const row = (
                  <>
                    <p className="pt-1 font-mono text-xs text-mute">{r.date}</p>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${r.kind === "Judge" ? "bg-sun text-ink" : "border border-line text-dim"}`}
                        >
                          {r.kind}
                        </span>
                        <h3 className="text-lg text-paper transition-colors">{r.title}</h3>
                      </div>
                      <p className="mt-2 leading-relaxed text-dim">{r.detail}</p>
                    </div>
                    <span className="arrow hidden pt-1 text-right font-mono text-sm text-mute sm:block" aria-hidden="true">
                      {r.href ? "↗" : ""}
                    </span>
                  </>
                );
                const cls = "rec grid gap-2 py-6 sm:grid-cols-[6.5rem_1fr_1.5rem] sm:gap-6";
                return (
                  <li key={r.date + r.title} className="border-b border-line">
                    {r.href ? (
                      <a href={r.href} target="_blank" rel="noreferrer" className={cls}>
                        {row}
                      </a>
                    ) : (
                      <div className={cls}>{row}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section id="contact" className="sec">
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-end">
            <div>
              <Label n="05">Contact</Label>
              <h2 className="mt-6 font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-[-0.03em]">
                Coffee chats
                <br />
                <em className="text-sun">welcome.</em>
              </h2>
            </div>
            <div>
              <p className="max-w-lg text-lg text-dim">
                Happy to talk AI systems, defense tech, sourcing and trade, startups or games. Email is the fastest
                way to reach me.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href={`mailto:${site.email}`} className="u break-all font-serif text-[clamp(1.75rem,3.4vw,3rem)] leading-tight">
                  {site.email}
                </a>
                <CopyEmail email={site.email} />
              </div>
              <ul className="mt-10 flex flex-wrap gap-3">
                {site.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="btn">
                      {l.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="wrap flex flex-wrap justify-between gap-4 py-8 font-mono text-xs text-mute">
          <p>© 2026 {site.name}</p>
          <p>
            Seoul <Clock /> · San Francisco <Clock tz="America/Los_Angeles" /> ·{" "}
            <a href="https://github.com/mAengo31/mAengo31.github.io" className="u hover:text-paper">
              Source
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
