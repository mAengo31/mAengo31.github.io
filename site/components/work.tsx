"use client";

import { useState } from "react";
import { areas, projects, type Area } from "@/lib/data";

const spot = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

export function Work() {
  const [area, setArea] = useState<Area | "All">("All");
  const shown = area === "All" ? projects : projects.filter((p) => p.area === area);
  const count = (a: Area | "All") => (a === "All" ? projects.length : projects.filter((p) => p.area === a).length);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-12 flex flex-wrap gap-2">
        {(["All", ...areas] as const).map((a) => (
          <button key={a} type="button" className="chip" aria-pressed={a === area} onClick={() => setArea(a)}>
            {a} <span className="opacity-60">{count(a)}</span>
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.name}>
            <article className="card" onPointerMove={spot}>
              <p className="flex justify-between font-mono text-xs text-mute">
                <span>
                  <span className="text-sun">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span> · {p.area}
                </span>
                <span>{p.year}</span>
              </p>
              <h3 className="mt-10 font-serif text-4xl leading-none">
                <a href={p.repo} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 focus-visible:outline-none">
                  {p.name}
                </a>
              </h3>
              <p className="mt-4 leading-relaxed text-dim">{p.blurb}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Built with">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-mute">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex gap-6 pt-8 font-mono text-xs">
                <span className="text-paper">
                  Code <span className="arrow">↗</span>
                </span>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="u relative z-10 text-sun">
                    Live ↗
                  </a>
                )}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
