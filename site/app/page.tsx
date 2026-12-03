import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Palette } from "@/components/palette";
import { Clock, CopyEmail } from "@/components/bits";
import { site, timeline } from "@/lib/data";

const nav = [
  ["About", "about"],
  ["Work", "work"],
  ["Timeline", "timeline"],
  ["Contact", "contact"],
];

const facts = [
  ["Based in", "Seoul"],
  ["Studying", "Physics, SNU"],
  ["Also known as", "Mingeon Kim"],
  ["Into", "Trading, video, languages"],
];

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
      <span className="text-sun">{n}</span> / {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <a href="#about" className="skip">
        Skip to content
      </a>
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
              <Label n="01">About</Label>
              <h2 className="h2 mt-6">
                Hi, I&apos;m <em className="text-sun">Edward.</em>
              </h2>
              <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-dim">
                <p>
                  I study physics at Seoul National University and build AI systems: puzzle solvers, research
                  agents, edge perception and tools for prediction markets.
                </p>
                <p>
                  In 2019 I started Studio BIC, an indie game studio. Our game GENERATIONS won the Minister of
                  Culture, Sports and Tourism Award at the 2021 Global Indie Game Development Competition. Since
                  then I&apos;ve done NLP and speech-recognition research at SNU AI Lab, and I&apos;m an alumnus
                  of SNUSV.net, SNU&apos;s student venture network.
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
                <Label n="02">Work</Label>
                <h2 className="h2 mt-6">
                  Things I&apos;ve <em className="text-sun">built.</em>
                </h2>
              </div>
              <p className="max-w-sm text-dim">
                Open-source projects from my GitHub, from ARC-AGI puzzles to Jetson boards to poker night.
              </p>
            </div>
            <Work />
          </div>
        </section>

        <section id="timeline" className="sec">
          <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="self-start lg:sticky lg:top-28">
              <Label n="03">Timeline</Label>
              <h2 className="h2 mt-6">
                How I got <em className="text-sun">here.</em>
              </h2>
            </div>
            <ol className="border-t border-line">
              {timeline.map((t) => (
                <li
                  key={t.year}
                  className="group grid gap-2 border-b border-line py-8 sm:grid-cols-[8rem_1fr] sm:gap-8"
                >
                  <p className="font-serif text-5xl leading-none text-mute transition-colors duration-300 group-hover:text-sun">
                    {t.year}
                  </p>
                  <div className="transition-transform duration-300 group-hover:translate-x-1">
                    <h3 className="text-xl text-paper">{t.title}</h3>
                    <p className="mt-2 leading-relaxed text-dim">{t.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="sec">
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-end">
            <div>
              <Label n="04">Contact</Label>
              <h2 className="mt-6 font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-[-0.03em]">
                Coffee chats
                <br />
                <em className="text-sun">welcome.</em>
              </h2>
            </div>
            <div>
            <p className="max-w-lg text-lg text-dim">
              Happy to talk startups, AI systems, games or markets. Email is the fastest way to reach me.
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
            It&apos;s <Clock /> in Seoul ·{" "}
            <a href="https://github.com/mAengo31/mAengo31.github.io" className="u hover:text-paper">
              Source
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
