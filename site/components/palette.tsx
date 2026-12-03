"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { now, projects, site } from "@/lib/data";
import { burstField, morphField } from "./hero";

type Command = { label: string; kind: string; run: () => void };

const go = (id: string) => () =>
  document.getElementById(id)?.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
const open = (href: string) => () => window.open(href, "_blank", "noopener");

const commands: Command[] = [
  { label: "Now", kind: "Go to", run: go("now") },
  { label: "About", kind: "Go to", run: go("about") },
  { label: "Work", kind: "Go to", run: go("work") },
  { label: "Record: judging, talks, awards", kind: "Go to", run: go("record") },
  { label: "Contact", kind: "Go to", run: go("contact") },
  { label: "Copy email address", kind: "Action", run: () => navigator.clipboard.writeText(site.email) },
  { label: "Burst the particle field", kind: "Play", run: () => (go("top")(), burstField()) },
  ...site.links.map((l) => ({ label: l.label, kind: "Open", run: open(l.href) })),
  ...now.map((r) => ({ label: r.org, kind: r.role, run: open(r.href) })),
  ...projects.flatMap((p) => {
    const href = p.repo ?? p.live;
    return href ? [{ label: p.name, kind: "Project", run: open(href) }] : [];
  }),
];

export function Palette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const items = useMemo(() => {
    const q = query.trim();
    const hits = commands.filter((c) => `${c.kind} ${c.label}`.toLowerCase().includes(q.toLowerCase()));
    if (!q) return hits;
    return [...hits, { label: `Write “${q}” in particles`, kind: "Play", run: () => (go("top")(), morphField(q)) }];
  }, [query]);

  const show = () => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.getElementById(`cmd-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (c?: Command) => {
    if (!c) return;
    dialog.current?.close();
    c.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") setActive((a) => (a + 1) % items.length);
    else if (e.key === "ArrowUp") setActive((a) => (a - 1 + items.length) % items.length);
    else if (e.key === "Enter") run(items[active]);
    else return;
    e.preventDefault();
  };

  return (
    <>
      <button type="button" onClick={show} className="btn" aria-haspopup="dialog">
        <span className="md:hidden">Menu</span>
        <span className="hidden md:inline">Search</span>
        <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[10px] md:inline">⌘K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Command menu"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="mx-auto mt-[12vh] w-[min(36rem,calc(100%-2rem))] rounded-2xl border border-line bg-ink-2 p-0 text-paper shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-list"
          aria-activedescendant={items.length ? `cmd-${active}` : undefined}
          aria-label="Search pages, links and projects"
          placeholder="Search or type a word…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-14 w-full border-b border-line bg-transparent px-5 font-mono text-sm placeholder:text-mute focus:outline-none"
        />
        <ul id="cmd-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {items.map((c, i) => (
            <li
              key={c.kind + c.label}
              id={`cmd-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => run(c)}
              className={`flex min-h-11 cursor-pointer items-center justify-between rounded-lg px-3 text-sm ${i === active ? "bg-paper/10 text-paper" : "text-dim"}`}
            >
              {c.label}
              <span className="font-mono text-[11px] text-mute">{c.kind}</span>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
