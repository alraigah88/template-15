import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import type { ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "securify — protect your data" },
      { name: "description", content: "Guarding your data with utmost care, empowering you with privacy everywhere." },
      { property: "og:title", content: "securify — protect your data" },
      { property: "og:description", content: "Guarding your data with utmost care, empowering you with privacy everywhere." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  component: App,
});

function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: any }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

const Logo = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 256 256" className={className} aria-hidden="true">
    <path
      d="M 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 128 L 64 128 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z M 128 64 L 128 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 Z M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 128 0 L 192 0 Z"
      fill="#ffffff"
    />
  </svg>
);

const SectionTag = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center gap-2 bg-neutral-900/90 backdrop-blur rounded-full px-4 py-2 text-xs text-white/70">
    <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
    {children}
  </span>
);

const Diagonal = ({ deg = 20, w = "w-16", className = "" }: { deg?: number; w?: string; className?: string }) => (
  <span className={`hidden md:block h-px ${w} bg-white/40 ${className}`} style={{ transform: `rotate(${deg}deg)` }}></span>
);

const Placeholder = ({ label, className = "" }: { label: string; className?: string }) => (
  <div className={`relative overflow-hidden bg-neutral-900 ph-stripes border border-white/10 rounded-3xl ${className}`}>
    <span className="absolute bottom-4 left-4 font-mono text-[11px] text-white/40 lowercase">{label}</span>
  </div>
);

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["platform", "solutions", "company", "support"];
  return (
    <div className="absolute top-0 left-0 right-0 z-30 px-6 md:px-10 pt-6">
      <nav className="flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 bg-neutral-900/90 backdrop-blur rounded-full pl-4 pr-6 py-3">
          <Logo />
          <span className="text-white text-sm font-normal tracking-tight">securify</span>
        </a>

        <div className="hidden md:flex items-center gap-1 bg-neutral-900/90 backdrop-blur rounded-full px-3 py-2">
          {links.map((l) => (
            <a key={l} href={"#" + l} className="text-neutral-300 hover:text-white transition-colors text-sm px-5 py-2 rounded-full">{l}</a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden flex items-center justify-center bg-neutral-900/90 backdrop-blur rounded-full h-11 w-11 text-white"
            aria-label="menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <><path d="M3 7h18" /><path d="M3 12h18" /><path d="M3 17h18" /></>}
            </svg>
          </button>
          <button className="bg-white text-black text-sm font-normal rounded-full px-6 py-3 hover:bg-neutral-200 transition-colors">get started</button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden mt-3 bg-neutral-900/95 backdrop-blur rounded-3xl p-3 flex flex-col">
          {links.map((l) => (
            <a key={l} href={"#" + l} onClick={() => setOpen(false)} className="text-neutral-300 hover:text-white transition-colors text-sm px-4 py-3 rounded-2xl">{l}</a>
          ))}
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative w-full overflow-hidden bg-black min-h-[900px] h-[900px]">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay loop muted playsInline preload="auto"
        width={1440}
        height={900}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_063509_7d167302-4fd4-480b-8260-18ab572333d4.mp4"
      />
      <Navbar />
      <div className="relative h-full w-full">
        <h1 className="anim-up hero-title absolute text-white font-medium text-[14vw] md:text-[13vw] left-4 md:left-10 top-[18%]" style={{ animationDelay: "0.15s" }}>protect</h1>
        <h1 className="anim-up hero-title absolute text-white font-medium text-[14vw] md:text-[13vw] right-4 md:right-10 top-[38%]" style={{ animationDelay: "0.3s" }}>your</h1>
        <h1 className="anim-up hero-title absolute text-white font-medium text-[14vw] md:text-[13vw] left-[18%] md:left-[28%] top-[58%]" style={{ animationDelay: "0.45s" }}>data</h1>

        <p className="anim-up absolute left-6 md:left-10 top-[46%] max-w-[240px] text-[15px] leading-snug text-white/90" style={{ animationDelay: "0.6s" }}>
          we can guarding your data with utmost care, empowering you with privacy everywhere
        </p>

        <div className="anim-up absolute right-6 md:right-24 top-[14%]" style={{ animationDelay: "0.7s" }}>
          <div className="flex items-center gap-3 justify-end">
            <Diagonal deg={20} w="w-24" />
            <span className="text-4xl md:text-5xl font-medium tracking-tight">+65k</span>
          </div>
          <p className="text-xs md:text-sm text-white/70 mt-1 text-right">startups use</p>
        </div>

        <div className="anim-up absolute left-6 md:left-20 bottom-20 md:bottom-24" style={{ animationDelay: "0.8s" }}>
          <div className="flex items-center gap-3">
            <span className="text-4xl md:text-5xl font-medium tracking-tight">+1.5b</span>
            <Diagonal deg={-20} w="w-24" />
          </div>
          <p className="text-xs md:text-sm text-white/70 mt-1">gb data was protected</p>
        </div>

        <div className="anim-up absolute right-6 md:right-20 bottom-16 md:bottom-20" style={{ animationDelay: "0.9s" }}>
          <div className="flex items-center gap-3 justify-end">
            <Diagonal deg={-20} w="w-24" />
            <span className="text-4xl md:text-5xl font-medium tracking-tight">+300k</span>
          </div>
          <p className="text-xs md:text-sm text-white/70 mt-1 text-right">downloads</p>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black"></div>
    </section>
  );
}

function Trusted() {
  const names = ["northwind", "acme", "vellum", "monzo", "lumen", "kestrel", "orbital", "fathom"];
  const row = [...names, ...names];
  return (
    <section className="border-y border-white/10 py-10 overflow-hidden">
      <p className="text-center text-xs text-white/40 mb-7 lowercase">trusted by security teams at fast-growing companies</p>
      <div className="relative">
        <div className="flex w-max marquee-track">
          {row.map((n, i) => (
            <div key={i} className="flex items-center gap-2 px-9 text-white/55 text-lg font-medium tight whitespace-nowrap">
              <Logo className="h-4 w-4 opacity-50" />
              {n}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent"></div>
      </div>
    </section>
  );
}

const FEATURES = [
  { k: "01", t: "end-to-end encryption", d: "every byte is sealed with aes-256 before it ever leaves the device. keys you own, never us." },
  { k: "02", t: "zero-trust access", d: "continuous verification on every request. no implicit trust, no standing credentials, no surprises." },
  { k: "03", t: "real-time threat watch", d: "anomalies surface the moment they appear, with context and a one-tap response built in." },
  { k: "04", t: "private by default", d: "data minimisation baked into the core. we collect what's needed and nothing more." },
  { k: "05", t: "audit you can trust", d: "an immutable, exportable trail of every access and change, ready for any compliance review." },
  { k: "06", t: "deploy anywhere", d: "cloud, on-prem or fully air-gapped. the same guarantees follow your data everywhere." },
];

function FeatureCard({ k, t, d }: { k: string; t: string; d: string }) {
  return (
    <div className="group relative bg-neutral-900 border border-white/10 rounded-3xl p-7 hover:border-white/30 transition-colors">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-xs text-white/40">{k}</span>
        <Diagonal deg={20} w="w-10" className="group-hover:bg-white/70 transition-colors" />
      </div>
      <h3 className="text-xl font-medium tight mb-2">{t}</h3>
      <p className="text-sm leading-relaxed text-white/60">{d}</p>
    </div>
  );
}

function Features() {
  return (
    <section id="platform" className="px-6 md:px-10 py-24 md:py-32 max-w-7xl mx-auto">
      <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
        <div>
          <SectionTag>the platform</SectionTag>
          <h2 className="hero-title text-5xl md:text-7xl font-medium mt-6 max-w-3xl">everything you need to stay secure</h2>
        </div>
        <p className="text-white/60 text-[15px] leading-snug max-w-xs">one platform that quietly handles encryption, access and monitoring so your team can ship without looking over its shoulder.</p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map((f, i) => <Reveal key={f.k} delay={(i % 3) * 100}><FeatureCard {...f} /></Reveal>)}
      </div>
    </section>
  );
}

const STEPS = [
  { k: "step 01", t: "connect your stack", d: "drop in a single sdk or point us at your cloud. securify maps every data store and surface in minutes, no migration required.", img: "dashboard — connection map" },
  { k: "step 02", t: "set the rules once", d: "describe who can touch what in plain language. policies compile to zero-trust controls enforced on every request.", img: "policy editor ui" },
  { k: "step 03", t: "watch it work", d: "a live feed of access, threats and resolutions. when something looks wrong, respond in a single tap from anywhere.", img: "live threat feed" },
];

function HowItWorks() {
  return (
    <section id="solutions" className="px-6 md:px-10 py-24 md:py-32 max-w-7xl mx-auto">
      <Reveal className="text-center mb-16">
        <SectionTag>how it works</SectionTag>
        <h2 className="hero-title text-5xl md:text-7xl font-medium mt-6">secure in three moves</h2>
      </Reveal>
      <div className="flex flex-col gap-20 md:gap-28">
        {STEPS.map((s, i) => (
          <div key={s.k} className={`flex flex-col gap-8 md:gap-16 items-center ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
            <Reveal className="flex-1">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-xs text-white/40">{s.k}</span>
                <Diagonal deg={20} w="w-16" />
              </div>
              <h3 className="hero-title text-3xl md:text-5xl font-medium mb-4">{s.t}</h3>
              <p className="text-white/60 text-[15px] md:text-base leading-relaxed max-w-md">{s.d}</p>
            </Reveal>
            <Reveal delay={120} className="flex-1 w-full">
              <Placeholder label={s.img} className="w-full aspect-[4/3]" />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

const STATS = [
  { n: "99.99%", l: "uptime across all regions", deg: 20 },
  { n: "<40ms", l: "median encryption overhead", deg: -20 },
  { n: "0", l: "breaches since day one", deg: 20 },
];

function StatsBand() {
  return (
    <section className="border-y border-white/10 py-20 md:py-28">
      <div className="px-6 md:px-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6">
        {STATS.map((s, i) => (
          <Reveal key={s.l} delay={i * 120} className="text-center">
            <div className="flex items-center justify-center gap-4 mb-3">
              <Diagonal deg={s.deg} w="w-14" />
              <span className="hero-title text-6xl md:text-7xl font-medium">{s.n}</span>
              <Diagonal deg={-s.deg} w="w-14" />
            </div>
            <p className="text-sm text-white/60 lowercase">{s.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ComplianceTestimonial() {
  const badges = ["soc 2 type ii", "iso 27001", "gdpr", "hipaa", "ccpa", "pci dss"];
  return (
    <section id="company" className="px-6 md:px-10 py-24 md:py-32 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Reveal className="bg-neutral-900 border border-white/10 rounded-3xl p-8 md:p-10">
          <SectionTag>certified</SectionTag>
          <h3 className="hero-title text-3xl md:text-4xl font-medium mt-6 mb-8">compliant out of the box</h3>
          <div className="flex flex-wrap gap-2">
            {badges.map((b) => (
              <span key={b} className="inline-flex items-center gap-2 border border-white/15 rounded-full px-4 py-2.5 text-sm text-white/80">
                <Logo className="h-3.5 w-3.5 opacity-60" />{b}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} as="figure" className="bg-white text-black rounded-3xl p-8 md:p-10 flex flex-col justify-between">
          <blockquote className="hero-title text-2xl md:text-3xl font-medium leading-tight">
            “we moved our entire customer vault to securify in a weekend. it's the first security tool the whole team actually likes using.”
          </blockquote>
          <figcaption className="flex items-center gap-3 mt-10">
            <div className="h-11 w-11 rounded-full bg-neutral-200 ph-stripes"></div>
            <div className="leading-tight">
              <div className="text-sm font-medium tight">mara ellison</div>
              <div className="text-xs text-black/55">cto, northwind</div>
            </div>
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}

const PLANS = [
  { name: "starter", m: 0, y: 0, blurb: "for side projects and early experiments.", feats: ["up to 3 data stores", "aes-256 encryption", "community support", "7-day audit log"], cta: "start free", hl: false },
  { name: "team", m: 49, y: 39, blurb: "for growing teams that ship every day.", feats: ["unlimited data stores", "zero-trust access", "real-time threat watch", "1-year audit log", "soc 2 reports"], cta: "get started", hl: true },
  { name: "enterprise", m: null as number | null, y: null as number | null, blurb: "for organisations with serious scale.", feats: ["air-gapped deploy", "custom policies", "dedicated engineer", "unlimited retention", "99.99% sla"], cta: "talk to us", hl: false },
];

function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="support" className="px-6 md:px-10 py-24 md:py-32 max-w-7xl mx-auto">
      <Reveal className="text-center mb-12">
        <SectionTag>pricing</SectionTag>
        <h2 className="hero-title text-5xl md:text-7xl font-medium mt-6">simple, honest pricing</h2>
        <div className="inline-flex items-center gap-1 bg-neutral-900/90 backdrop-blur rounded-full p-1 mt-8">
          <button onClick={() => setYearly(false)} className={`text-sm px-5 py-2 rounded-full transition-colors ${!yearly ? "bg-white text-black" : "text-white/70 hover:text-white"}`}>monthly</button>
          <button onClick={() => setYearly(true)} className={`text-sm px-5 py-2 rounded-full transition-colors ${yearly ? "bg-white text-black" : "text-white/70 hover:text-white"}`}>yearly <span className={yearly ? "text-black/50" : "text-white/40"}>-20%</span></button>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 110} className={`rounded-3xl p-8 border ${p.hl ? "bg-white text-black border-white" : "bg-neutral-900 text-white border-white/10"}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium tight">{p.name}</h3>
              {p.hl && <span className="text-xs bg-black text-white rounded-full px-3 py-1">popular</span>}
            </div>
            <div className="mt-6 mb-1 flex items-end gap-1">
              {p.m === null
                ? <span className="hero-title text-5xl font-medium">let's talk</span>
                : <><span className="hero-title text-5xl font-medium">${yearly ? p.y : p.m}</span><span className={`text-sm mb-1 ${p.hl ? "text-black/50" : "text-white/50"}`}>/mo</span></>}
            </div>
            <p className={`text-sm mb-7 ${p.hl ? "text-black/60" : "text-white/60"}`}>{p.blurb}</p>
            <button className={`w-full rounded-full py-3 text-sm transition-colors ${p.hl ? "bg-black text-white hover:bg-neutral-800" : "bg-white text-black hover:bg-neutral-200"}`}>{p.cta}</button>
            <ul className="mt-7 flex flex-col gap-3">
              {p.feats.map((f) => (
                <li key={f} className={`flex items-center gap-3 text-sm ${p.hl ? "text-black/75" : "text-white/70"}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="shrink-0"><path d="M4 12l5 5L20 6" /></svg>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const FAQS = [
  { q: "where is my data stored?", a: "wherever you choose — our cloud, your cloud, on-prem or fully air-gapped. the same encryption and access guarantees follow your data to every environment." },
  { q: "can securify see my data?", a: "no. encryption keys are generated and held by you. we operate on a strict zero-knowledge basis, so even our own engineers can't read what you store." },
  { q: "how long does setup take?", a: "most teams are live in under an hour. drop in the sdk or connect your cloud, define a policy in plain language, and you're protected." },
  { q: "do you support compliance audits?", a: "yes. every access and change is written to an immutable, exportable trail, and soc 2 / iso reports are a click away on team and enterprise plans." },
];

function Faq() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section className="px-6 md:px-10 py-24 md:py-32 max-w-3xl mx-auto">
      <Reveal className="text-center mb-12">
        <SectionTag>questions</SectionTag>
        <h2 className="hero-title text-4xl md:text-6xl font-medium mt-6">good to know</h2>
      </Reveal>
      <div className="flex flex-col gap-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={i} delay={i * 80} className="bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden">
              <button onClick={() => setOpen(isOpen ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="text-base md:text-lg font-medium tight">{f.q}</span>
                <span className={`shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </button>
              <div className="grid transition-all duration-300" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-sm leading-relaxed text-white/60">{f.a}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="relative px-6 md:px-10 py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 opacity-30 ph-stripes"></div>
      <Reveal className="relative max-w-5xl mx-auto text-center">
        <h2 className="hero-title text-6xl md:text-[9vw] font-medium leading-[0.92]">
          start protecting<br />your data today
        </h2>
        <p className="text-white/60 text-base mt-8 max-w-md mx-auto">join 65,000 startups guarding their data with securify. free to start, no card required.</p>
        <div className="flex items-center justify-center gap-3 mt-10 flex-wrap">
          <button className="bg-white text-black text-sm rounded-full px-7 py-3.5 hover:bg-neutral-200 transition-colors">get started</button>
          <button className="border border-white/20 text-white text-sm rounded-full px-7 py-3.5 hover:border-white/50 transition-colors">book a demo</button>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const cols = [
    { h: "platform", items: ["encryption", "access control", "threat watch", "audit logs"] },
    { h: "company", items: ["about", "careers", "blog", "press"] },
    { h: "support", items: ["docs", "status", "contact", "security"] },
  ];
  return (
    <footer className="border-t border-white/10 px-6 md:px-10 pt-16 pb-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:justify-between gap-12">
        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-4">
            <Logo />
            <span className="text-white text-sm">securify</span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed">guarding your data with utmost care, empowering you with privacy everywhere.</p>
        </div>
        <div className="grid grid-cols-3 gap-10 md:gap-16">
          {cols.map((c) => (
            <div key={c.h}>
              <div className="text-xs text-white/40 mb-4 lowercase">{c.h}</div>
              <ul className="flex flex-col gap-3">
                {c.items.map((it) => (
                  <li key={it}><a href="#" className="text-sm text-white/70 hover:text-white transition-colors lowercase">{it}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-16 pt-8 border-t border-white/10">
        <p className="text-xs text-white/40">© 2026 securify, inc. all rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-white/40 hover:text-white transition-colors">privacy</a>
          <a href="#" className="text-xs text-white/40 hover:text-white transition-colors">terms</a>
          <a href="#" className="text-xs text-white/40 hover:text-white transition-colors">cookies</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Hero />
      <Trusted />
      <Features />
      <HowItWorks />
      <StatsBand />
      <ComplianceTestimonial />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </>
  );
}
