"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ============== CONSTANTS ============== */

const EMAIL = "ccokonkwojnr@gmail.com";
const GITHUB_LINK = "https://github.com/ccokonkwojnr-hue";

/* ============== DATA ============== */

const PRODUCTS = [
  {
    name: "CX Sonic Analyzer",
    category: "Music Tech",
    role: "Founder & Lead Engineer",
    launched: true,
    description:
      "Real-time audio analysis tool for producers and mix engineers, built to surface spectral balance, reverb characteristics, and mix decisions from live input.",
    outcomes: [
      "Delivered instant visual feedback for faster production and mixing decisions.",
      "Tuned the DSP workflow around modern genres including Afrobeats, pop, trap, and melodic rap.",
    ],
    tags: ["Audio DSP", "Real-time", "Music-tech"],
    href: "https://cx-sonic-analyzer.vercel.app",
  },
  {
    name: "CX Mix Translator",
    category: "Music Tech",
    role: "Founder & Lead Engineer",
    launched: true,
    description:
      "Browser-based mix translation tool that simulates seven playback contexts — mono, phone, laptop, car, club, small speaker, low volume — and returns a ranked action list so engineers know exactly what to fix before bouncing.",
    outcomes: [
      "Replaced the physical device-hopping loop with level-matched A/B simulation and structured diagnostics, all running locally via Web Audio API.",
      "Ships six diagnostic categories and a top-3 action list ranked by translation impact — decisions per minute, not features per screen.",
    ],
    tags: ["Web Audio API", "DSP", "Music-tech"],
    href: "https://cx-mix-translator.vercel.app",
  },
  {
    name: "Afrobeat Studio MCP",
    category: "Music Tech",
    role: "Founder & Lead Engineer",
    launched: true,
    description:
      "Open-source MCP server and in-browser studio that lets Claude analyse a mix and generate Afrobeats, amapiano and afro-house MIDI grooves, then scores every groove against explicit, editable genre rules.",
    outcomes: [
      "Ported the CX Mix Translator analysis to Node and added tempo, key and BS.1770 loudness measurement, exposed as MCP tools.",
      "Ships a reproducible evaluation harness, 25 automated tests and CI, and documents its limits plainly: rules are an editable encoding, audio tests are synthetic.",
    ],
    tags: ["MCP", "TypeScript", "DSP", "Music-tech"],
    href: "https://ccokonkwojnr-hue.github.io/afrobeat-studio-mcp/",
    linkLabel: "Try it live",
  },
  {
    name: "CX Tine",
    category: "Music Tech",
    role: "Founder & Lead Engineer",
    launched: false,
    status: "Built · DAW-tested",
    description:
      "Tine electric-piano instrument (AU, VST3 and Standalone) modelling five classic eras — Early, Mark I, Mark II, Mark V and Piano Bass — with a sampler layer for loading and mapping your own one-shots through the same tone controls.",
    outcomes: [
      "Built with JUCE and C++; physical modelling blended with a sampler layer and saveable .cxtine presets.",
      "Built on Mac (Standalone, AU and VST3) and tested in FL Studio; offline checks passed for tuning, velocity layers, zones and preset save/reload.",
    ],
    tags: ["JUCE", "C++", "AU / VST3", "Music-tech"],
  },
  {
    name: "CX Vocal Chain",
    category: "Music Tech",
    role: "Founder & Lead Engineer",
    launched: true,
    status: "Free download · Mac + Windows",
    description:
      "All-in-one vocal chain plug-in (AU, VST3 and Standalone) built from my own production chains: reorderable modules, a parallel split, shaping and clean-up EQ, multiband and levelling compression, de-essing, resonance suppression, saturation and parallel delay/reverb, plus a reference-track Match feature.",
    outcomes: [
      "Ships 10 presets modelled on real chains I use — including Say My Mind, recreated from a Logic session — with drag-to-reorder modules saved with the session.",
      "Validated with pluginval at strictness 10 (Mac AU + VST3) and automated DSP tests across all presets and 25 random chain orders; universal Mac build (Apple Silicon + Intel) plus Windows VST3, free on Gumroad.",
    ],
    tags: ["JUCE", "C++", "AU / VST3", "Music-tech"],
    href: "https://cosmochrismedia.gumroad.com/l/cxvocalchain",
    linkLabel: "Download free",
  },
  {
    name: "Find My Lost Money UK",
    category: "Fintech",
    role: "Founder & Product Builder",
    launched: true,
    description:
      "Free UK self-search tool that guides users through 7 official routes for unclaimed funds — dormant bank accounts, lost pensions, NS&I, court funds, and more — with an optional assisted recovery service for those who need hands-on help.",
    outcomes: [
      "Simplified a fragmented, multi-agency public search process into one guided recovery workflow.",
      "Built conversion-optimised flows around trust, eligibility checking, and assisted claim support.",
    ],
    tags: ["AI", "Fintech", "Consumer", "Gov-tech"],
  },
  {
    name: "Surplus Recovery UK",
    category: "Fintech",
    role: "Founder & Product Builder",
    launched: true,
    description:
      "Specialist asset recovery platform helping former UK property owners identify and recover surplus funds linked to repossessions and enforcement sales — positioned around no-win-no-fee, with eligibility checking and guided inquiry capture.",
    outcomes: [
      "Turned a specialist recovery niche into a clear public-facing service with strong intent-led messaging.",
      "Built a focused acquisition funnel around credibility, regulatory awareness, and inquiry conversion.",
    ],
    tags: ["AI", "Fintech", "Recovery", "Legal-tech"],
  },
  {
    name: "CX Finance AI",
    category: "Fintech",
    role: "Founder & Lead Engineer",
    launched: true,
    description:
      "AI-powered finance research platform for market education, paper-trading workflows, scenario exploration, and agentic research — designed with compliance-aware guardrails and structured, decision-ready output.",
    outcomes: [
      "Built multi-step research flows generating market briefings, risk views, and revenue breakdowns in minutes.",
      "Created a natural-language experience so non-technical users can explore financial scenarios without spreadsheets or code.",
    ],
    tags: ["AI", "Fintech", "Agents", "LLMs"],
    href: "https://cx-finance-ai.vercel.app/",
  },
  {
    name: "AngleScope",
    category: "Sports AI",
    role: "Founder & Lead Engineer",
    launched: true,
    description:
      "AI football analytics lab delivering explainable match predictions, form analysis, and tactical breakdowns — built to show how structured reasoning and transparent AI can surface patterns across Premier League and European football.",
    outcomes: [
      "Designed every prediction around explainable outputs — reasoning chains, not just numbers.",
      "Ships daily match analysis covering form, head-to-head records, and tactical context.",
    ],
    tags: ["AI", "Sports", "Analytics", "Explainable AI"],
  },
  {
    name: "CourtScope",
    category: "Sports AI",
    role: "Founder & Lead Engineer",
    launched: true,
    description:
      "AI basketball analytics platform generating player comparisons, game predictions, and performance narratives — applying the same explainable-AI framework to NBA and college basketball.",
    outcomes: [
      "Built comparative analysis workflows that surface matchup edges and historical patterns.",
      "Focused on narrative-driven output that analysts and fans can read and act on.",
    ],
    tags: ["AI", "Sports", "Analytics", "Basketball"],
  },
];

const CATEGORIES = ["All", "Music Tech", "Fintech", "Sports AI"];

const PROOF_POINTS = [
  { value: "8+", label: "Products shipped" },
  { value: "Solo", label: "Builder, end-to-end" },
  { value: "51", label: "Verified music credits" },
  { value: "FCA", label: "Compliance-aware design" },
];

const MUSIC_LINKS = [
  {
    label: "Muso",
    href: "https://credits.muso.ai/profile/b50b30b3-9a27-46a6-b333-c3acf92f0bd3",
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/artist/6mwpo5RmH3GlJsEbAOTQQ7?si=xNvdih9uQsuLcKaIC08kJw",
  },
  {
    label: "Beatstars",
    href: "https://www.beatstars.com/chukiextra",
  },
  // Add back once populated: Linktree, Apple Music, YouTube, TikTok
];

/* ============== ATS CV GENERATOR ============== */

function openAtsCV() {
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>Christian Okonkwo — CV</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Arial,Helvetica,sans-serif;max-width:720px;margin:0 auto;padding:48px 40px;color:#111;font-size:11pt;line-height:1.5}
h1{font-size:20pt;margin-bottom:2px}
h2{font-size:12pt;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #333;padding-bottom:3px;margin:22px 0 10px}
h3{font-size:11pt;margin-bottom:2px}
p,li{font-size:11pt}
ul{margin:4px 0 12px 18px}
li{margin-bottom:3px}
.contact{font-size:10pt;color:#444;margin-bottom:6px}
.role{color:#555;font-size:10pt;margin-bottom:4px}
.section-item{margin-bottom:14px}
@media print{body{padding:24px 20px}h2{margin:16px 0 8px}}
</style></head><body>

<h1>Christian Okonkwo</h1>
<p class="contact">Nigeria (remote, UK &amp; global) · ${EMAIL} · github.com/ccokonkwojnr-hue</p>
<p class="contact">AI Product Builder · Full-Stack Developer · Music Technologist</p>

<h2>Professional Summary</h2>
<p>AI product builder, full-stack developer and music-domain expert who designs, builds, and ships consumer fintech tools, AI-powered analysis products, and music-tech software end-to-end as a solo builder. Experienced across the full product lifecycle — from compliance-aware product thinking and UX design to front-end engineering, DSP, and deployment — alongside rubric-based AI evaluation and music/video annotation for AI training programmes. 8+ products shipped; 51 verified music production and writing credits. Based in Nigeria, working remotely across UK and global time zones.</p>

<h2>Experience</h2>

<div class="section-item">
<h3>Music Domain Expert [Contract] — Mercor</h3>
<p class="role">2026 – Present · Remote</p>
<ul>
<li>Music-domain expert work supporting AI model training and evaluation, applying professional production and mixing expertise</li>
</ul></div>

<div class="section-item">
<h3>Music &amp; Video Annotator — Beatpulse Labs</h3>
<p class="role">June 2026 – Present · Remote</p>
<ul>
<li>Annotating music and video content to detailed rubrics for AI training datasets</li>
</ul></div>

<div class="section-item">
<h3>AI Evaluation Specialist — Outlier AI</h3>
<p class="role">November 2025 – January 2026 · Remote</p>
<ul>
<li>Completed 50+ rubric-based AI evaluation projects assessing model outputs for quality, accuracy and instruction-following</li>
</ul></div>

<h2>Technical Skills</h2>
<p><strong>Languages &amp; Frameworks:</strong> JavaScript, TypeScript, Python, React, Next.js, Node.js, HTML/CSS, Tailwind CSS</p>
<p><strong>AI &amp; Data:</strong> LLM integration (Gemini, OpenAI), multi-agent architectures, prompt engineering, agentic workflows</p>
<p><strong>Audio &amp; DSP:</strong> Web Audio API, real-time spectral analysis, biquad filter chains, M/S processing, LUFS metering</p>
<p><strong>Infrastructure:</strong> Vercel, Netlify, Git, REST APIs, Canvas 2D, offline rendering pipelines</p>
<p><strong>Product:</strong> Solo product design, compliance-aware UX (FCA-adjacent), conversion funnel design, ATS/SEO</p>

<h2>Products Shipped</h2>

<div class="section-item">
<h3>CX Sonic Analyzer — Music Tech</h3>
<p class="role">Founder &amp; Lead Engineer · Launched</p>
<ul>
<li>Real-time audio analysis tool for producers and mix engineers — spectral balance, reverb detection, mix diagnostics</li>
<li>Built with Web Audio API, tuned for Afrobeats, pop, trap, and melodic rap workflows</li>
</ul></div>

<div class="section-item">
<h3>CX Mix Translator — Music Tech</h3>
<p class="role">Founder &amp; Lead Engineer · Launched</p>
<ul>
<li>Browser-based mix translation tool simulating 7 playback contexts with level-matched A/B and ranked action lists</li>
<li>Fully local processing via Web Audio API — no upload, no backend, no dependencies</li>
</ul></div>

<div class="section-item">
<h3>Afrobeat Studio MCP — Music Tech</h3>
<p class="role">Founder &amp; Lead Engineer · Launched</p>
<ul>
<li>Open-source MCP server and in-browser tool that analyses mixes (tempo, key, LUFS, translation checks) and generates rule-checked Afrobeats, amapiano and afro-house MIDI grooves</li>
<li>TypeScript, Model Context Protocol, Web Audio API; reproducible evaluation harness, 25 tests, CI</li>
</ul></div>

<div class="section-item">
<h3>CX Tine — Music Tech</h3>
<p class="role">Founder &amp; Lead Engineer · Built, tested in FL Studio</p>
<ul>
<li>Tine electric-piano instrument (JUCE/C++, AU/VST3/Standalone) modelling five classic eras, with a sampler layer and .cxtine presets</li>
</ul></div>

<div class="section-item">
<h3>CX Vocal Chain — Music Tech</h3>
<p class="role">Founder &amp; Lead Engineer · Built — Mac AU/VST3/Standalone, automated tests passed</p>
<ul>
<li>All-in-one vocal chain plug-in (JUCE/C++, AU/VST3/Standalone) with reorderable modules, parallel split and presets from real production chains</li>
</ul></div>

<div class="section-item">
<h3>Find My Lost Money UK — Fintech</h3>
<p class="role">Founder &amp; Product Builder · Launched</p>
<ul>
<li>Free UK self-search tool covering 7 official routes for unclaimed funds with optional assisted recovery</li>
<li>Built conversion-optimised flows around trust, eligibility checking, and claim support</li>
</ul></div>

<div class="section-item">
<h3>Surplus Recovery UK — Fintech</h3>
<p class="role">Founder &amp; Product Builder · Launched</p>
<ul>
<li>Specialist asset recovery platform for former UK property owners — no-win-no-fee positioning</li>
<li>Focused funnel around credibility, regulatory awareness, and inquiry capture</li>
</ul></div>

<div class="section-item">
<h3>CX Finance AI — Fintech</h3>
<p class="role">Founder &amp; Lead Engineer · Launched</p>
<ul>
<li>AI finance research platform — market education, paper-trading, scenario exploration, agentic research</li>
<li>Compliance-aware guardrails with structured, decision-ready output via natural language</li>
</ul></div>

<div class="section-item">
<h3>AngleScope — Sports AI</h3>
<p class="role">Founder &amp; Lead Engineer · Launched</p>
<ul>
<li>AI football analytics lab — explainable match predictions, form analysis, tactical breakdowns</li>
</ul></div>

<div class="section-item">
<h3>CourtScope — Sports AI</h3>
<p class="role">Founder &amp; Lead Engineer · Launched</p>
<ul>
<li>AI basketball analytics — player comparisons, game predictions, performance narratives</li>
</ul></div>

<h2>Music &amp; Production</h2>
<p>51 verified production and writing credits on Muso.AI across Afrobeats, Trap, and R&amp;B. Production, mixing, songwriting, and sound design under the artist name ChukieXtra.</p>

<h2>Education</h2>
<p><strong>MSc Information Systems Management</strong> — University of Huddersfield, UK</p>
<p><strong>BSc Computer Science</strong> — Kwame Nkrumah University of Science and Technology (KNUST), Ghana</p>

</body></html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Christian_Okonkwo_CV.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ============== MOTION PRESETS ============== */

const sectionReveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const heroStagger = {
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const heroItem = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ============== MAIN ============== */

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  async function handleContact(e) {
    e.preventDefault();
    try {
      const res = await fetch("https://formspree.io/f/xpqnlbpb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      if (res.ok) {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
      }
    } catch {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
        "Portfolio inquiry from " + (form.name || "someone")
      )}&body=${encodeURIComponent(form.message)}`;
    }
  }

  return (
    <div
      className="min-h-screen bg-neutral-950 text-neutral-100 antialiased selection:bg-teal-300 selection:text-neutral-950 overflow-x-hidden"
      style={{ fontFamily: "'Geist', ui-sans-serif, system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Instrument Serif', ui-serif, Georgia, serif; font-weight: 400; letter-spacing: -0.01em; }
        .font-mono { font-family: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }
        .eyebrow { font-family: 'Geist Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; }
        .hairline { border-color: rgba(255,255,255,0.08); }
        .grain::before {
          content: "";
          position: fixed; inset: 0; pointer-events: none; z-index: 1;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>");
          opacity: 0.035;
          mix-blend-mode: overlay;
        }
        .nav-link { position: relative; }
        .nav-link::after {
          content: "";
          position: absolute; left: 0; right: 0; bottom: -4px;
          height: 1px; background: currentColor;
          transform: scaleX(0); transform-origin: right;
          transition: transform .35s cubic-bezier(.22,1,.36,1);
        }
        .nav-link:hover::after { transform: scaleX(1); transform-origin: left; }
        .link-underline {
          background-image: linear-gradient(currentColor, currentColor);
          background-size: 100% 1px;
          background-repeat: no-repeat;
          background-position: 0 100%;
          transition: background-size .3s ease;
        }
        .link-underline:hover { background-size: 0% 1px; background-position: 100% 100%; }
        .form-input {
          width: 100%;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          padding: 12px 16px;
          color: #f5f5f5;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: border-color .3s;
        }
        .form-input:focus { border-color: rgba(94,234,212,0.5); }
        .form-input::placeholder { color: rgba(255,255,255,0.25); }
        textarea.form-input { resize: vertical; min-height: 100px; }
      `}</style>

      {/* Background blobs */}
      <motion.div
        aria-hidden
        className="fixed top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-teal-500/10 blur-3xl pointer-events-none"
        animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="fixed bottom-[-15%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="grain" />

      {/* ===================== HEADER / NAV ===================== */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-lg bg-neutral-950/70 border-b hairline"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-5 flex items-center justify-between">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-display text-xl">Christian Okonkwo</span>
          </a>

          <nav className="flex items-center gap-4 md:gap-6 text-sm text-neutral-300">
            <a href="#work" className="nav-link hover:text-teal-300 transition-colors">
              Work
            </a>
            <a href="#music" className="nav-link hover:text-teal-300 transition-colors">
              Music
            </a>
            <a href="#cv" className="nav-link hover:text-teal-300 transition-colors">
              CV
            </a>
            <a href="#contact" className="nav-link hover:text-teal-300 transition-colors">
              Contact
            </a>
            <a
              href={GITHUB_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link hover:text-teal-300 transition-colors hidden md:inline"
            >
              GitHub ↗
            </a>
            <button
              onClick={openAtsCV}
              className="eyebrow group hidden md:inline-flex items-center gap-2 border hairline rounded-full px-3 py-1.5 text-neutral-200 hover:border-teal-300 hover:text-teal-300 transition-colors"
            >
              Download CV
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
            </button>
          </nav>
        </div>
      </header>

      {/* ===================== HERO ===================== */}
      <section id="top" className="relative z-10">
        <motion.div
          className="mx-auto max-w-6xl px-6 md:px-10 pt-20 md:pt-32 pb-20 md:pb-28"
          initial="initial"
          animate="animate"
          variants={heroStagger}
        >
          <motion.div className="flex items-center gap-3 mb-8" variants={heroItem}>
            <span className="h-px w-10 bg-teal-300/70" />
            <span className="eyebrow text-teal-300/90">
              AI Product Builder · Full-Stack Developer · Producer
            </span>
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="font-display text-5xl sm:text-6xl md:text-8xl leading-[0.95] tracking-tight max-w-5xl"
          >
            Christian{" "}
            <span className="text-neutral-500 italic">
              &ldquo;ChukieXtra&rdquo;
            </span>{" "}
            Okonkwo
          </motion.h1>

          <motion.div
            variants={heroItem}
            className="mt-10 grid gap-8 md:gap-14 md:grid-cols-2 max-w-4xl"
          >
            <p className="text-xl md:text-2xl text-neutral-300 leading-snug">
              I design, build, and ship{" "}
              <span className="text-teal-300">consumer fintech recovery tools</span>,{" "}
              <span className="text-teal-300">AI-powered analysis products</span>, and{" "}
              <span className="text-teal-300">music-tech software</span>{" "}
              — end-to-end, as a solo builder.
            </p>
            <p className="text-neutral-400 leading-relaxed">
              Currently focused on AI evaluation and music-domain expertise,
              UK financial recovery platforms, agentic research workflows, and
              creative production tools. Every product is architected, designed,
              built, and shipped by me — from compliance thinking to deployment.
              Based in Nigeria, working remotely across UK and global time
              zones — previously based in Huddersfield, UK.
            </p>
          </motion.div>

          {/* Proof strip */}
          <motion.div
            variants={heroItem}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border hairline"
          >
            {PROOF_POINTS.map((p, i) => (
              <div key={i} className="bg-neutral-950 px-5 py-4 md:px-6 md:py-5">
                <div className="font-display text-2xl md:text-3xl text-neutral-100">
                  {p.value}
                </div>
                <div className="eyebrow text-neutral-500 mt-1">{p.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={heroItem}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-teal-300 text-neutral-950 px-5 py-3 text-sm font-medium hover:bg-teal-200 hover:shadow-lg hover:shadow-teal-500/20 transition-all duration-300"
            >
              View work
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <a
              href="#music"
              className="group inline-flex items-center gap-2 rounded-full border hairline px-5 py-3 text-sm text-neutral-200 hover:border-teal-300 hover:text-teal-300 transition-colors"
            >
              Music &amp; production
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </motion.div>
        </motion.div>

        <div className="border-t hairline" />
      </section>

      {/* ===================== PUBLISHED WORK ===================== */}
      <motion.section id="work" className="relative z-10" {...sectionReveal}>
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-20 md:py-28">
          <SectionHeader number="01" title="All work" />

          {/* Tabs */}
          <div className="mt-12 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 text-sm rounded-full transition-colors ${
                    isActive
                      ? "text-neutral-950"
                      : "text-neutral-300 hover:text-teal-300"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-tab-pill"
                      className="absolute inset-0 bg-teal-300 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 38,
                      }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="mt-10 grid md:grid-cols-2 gap-px bg-white/5 border hairline">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProductCard key={p.name} product={p} index={i} />
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="border-t hairline" />
      </motion.section>

      {/* ===================== MUSIC & PRODUCTION ===================== */}
      <motion.section id="music" className="relative z-10" {...sectionReveal}>
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-24">
          <SectionHeader number="02" title="Music & production" />

          <div className="mt-12 grid gap-10 md:gap-16 md:grid-cols-2 items-start">
            <div>
              <p className="text-lg md:text-xl text-neutral-300 leading-relaxed">
                ChukieXtra is the creative and production identity behind my
                music work — producing, mixing, songwriting, and sound design
                across Afrobeats, Trap, and R&B.
              </p>
              <p className="mt-6 text-neutral-400 leading-relaxed">
                51 verified production and writing credits on{" "}
                <a
                  href="https://credits.muso.ai/profile/b50b30b3-9a27-46a6-b333-c3acf92f0bd3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 link-underline"
                >
                  Muso.AI
                </a>
                . The same ear for detail and systems thinking that goes into
                building software goes into building records — arrangement as
                architecture, mixing as interface design.
              </p>

              {/* Music links */}
              <div className="mt-8 flex flex-wrap gap-3">
                {MUSIC_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eyebrow inline-flex items-center gap-2 border hairline rounded-full px-4 py-2 text-neutral-200 hover:border-teal-300 hover:text-teal-300 transition-colors"
                  >
                    {link.label}
                    <span className="text-neutral-500">↗</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow text-neutral-500 mb-5 block">
                Services
              </span>
              <div className="grid grid-cols-2 gap-px bg-white/5 border hairline">
                {["Production", "Mixing", "Songwriting", "Custom Beats"].map(
                  (s) => (
                    <div
                      key={s}
                      className="bg-neutral-950 px-5 py-4 font-display text-lg md:text-xl text-neutral-100"
                    >
                      {s}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t hairline" />
      </motion.section>

      {/* ===================== CV ===================== */}
      <motion.section id="cv" className="relative z-10" {...sectionReveal}>
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-24">
          <SectionHeader number="03" title="Curriculum Vitae" />

          <div className="mt-12 grid gap-10 md:gap-16 md:grid-cols-2 items-start">
            <div>
              <h3 className="font-display text-3xl md:text-5xl leading-tight">
                Download my CV
              </h3>
              <p className="mt-6 text-neutral-400 leading-relaxed">
                For recruiters and hiring managers — an ATS-friendly overview
                of my experience across AI product building, fintech, music
                technology, full-stack software delivery, and creative work.
                Downloads as a clean, printable page you can save as PDF.
              </p>
              <div className="mt-8">
                <button
                  onClick={openAtsCV}
                  className="group inline-flex items-center gap-2 rounded-full bg-teal-300 text-neutral-950 px-5 py-3 text-sm font-medium hover:bg-teal-200 hover:shadow-lg hover:shadow-teal-500/20 transition-all duration-300"
                >
                  Download CV
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  >
                    ↓
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-5">
              <span className="eyebrow text-neutral-500 block">
                What you&rsquo;ll find
              </span>
              {[
                "AI product execution — from zero to shipped, across multiple domains",
                "Full-stack delivery — React, Next.js, Node, Python, cloud infra",
                "AI evaluation & music-domain expertise — rubric-based evaluation, annotation, expert review",
                "Consumer fintech — regulatory awareness, FCA-adjacent product thinking",
                "Music technology — DSP, real-time audio, creative tooling",
                "51 verified production credits across Afrobeats, Trap, and R&B",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-baseline gap-3 text-sm text-neutral-300"
                >
                  <span className="font-mono text-teal-300/70 text-xs shrink-0">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t hairline" />
      </motion.section>

      {/* ===================== CONTACT ===================== */}
      <motion.section id="contact" className="relative z-10" {...sectionReveal}>
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-24">
          <SectionHeader number="04" title="Contact" />

          <div className="mt-12 grid gap-12 md:gap-16 md:grid-cols-2 items-start">
            <div>
              <h2 className="font-display text-3xl md:text-5xl leading-tight">
                Looking for an{" "}
                <span className="italic text-teal-300">AI product builder</span>{" "}
                who ships end-to-end?
              </h2>
              <p className="mt-6 text-neutral-400 leading-relaxed">
                I&rsquo;m open to AI evaluation and music-domain expert roles,
                product engineering roles, contract work, and technical
                co-founder conversations across AI, fintech, and creative-tech.
                Based in Nigeria, working remotely across UK and global time
                zones. Prefer email? Reach me at{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-teal-300 link-underline"
                >
                  {EMAIL}
                </a>
                .
              </p>
            </div>

            {/* Contact form */}
            <div className="bg-neutral-900/50 border hairline rounded-xl p-6 md:p-8">
              <div className="eyebrow text-neutral-500 mb-6">Send a message</div>
              {sent ? (
                <div className="text-teal-300 text-sm py-8 text-center">
                  Message sent — I&rsquo;ll get back to you soon.
                </div>
              ) : (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your name"
                    className="form-input"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                  <input
                    type="email"
                    placeholder="Your email"
                    className="form-input"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                  />
                  <textarea
                    placeholder="What are you working on?"
                    className="form-input"
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                  />
                  <button
                    onClick={handleContact}
                    className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-teal-300 text-neutral-950 px-5 py-3 text-sm font-medium hover:bg-teal-200 hover:shadow-lg hover:shadow-teal-500/20 transition-all duration-300"
                  >
                    Send message
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ===================== FOOTER ===================== */}
      <footer className="relative z-10 border-t hairline">
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-2xl">Christian Okonkwo</div>
            <div className="mt-1 text-sm text-neutral-500">
              Nigeria · Remote (UK &amp; global) &nbsp;·&nbsp;{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="link-underline hover:text-teal-300"
              >
                {EMAIL}
              </a>
              &nbsp;·&nbsp;{" "}
              <a
                href={GITHUB_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline hover:text-teal-300"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="eyebrow text-neutral-500 max-w-xs md:text-right">
            AI products · Music technology · Fintech
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============== SUB-COMPONENTS ============== */

function SectionHeader({ number, title }) {
  return (
    <div className="flex items-baseline justify-between gap-6 flex-wrap">
      <div className="flex items-baseline gap-4">
        <span className="eyebrow text-teal-300/80">{number}</span>
        <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
      </div>
      <div className="h-px flex-1 bg-white/10 min-w-10 translate-y-[-4px]" />
    </div>
  );
}

function ProductCard({ product, index }) {
  const {
    name,
    description,
    outcomes,
    tags,
    category,
    role,
    href,
    launched,
    status,
    linkLabel,
  } = product;

  const hasLink = Boolean(href);

  const cardContent = (
    <>
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="eyebrow text-neutral-500 mb-3">Role: {role}</div>
          <h3 className="font-display text-3xl md:text-4xl leading-tight">
            {name}
          </h3>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="font-mono text-[10px] text-teal-300/80 border hairline px-2 py-1 rounded-full uppercase tracking-wider">
            {category}
          </span>
          {status ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-amber-300 border border-amber-300/20 bg-amber-300/5 px-2 py-1 rounded-full uppercase tracking-wider">
              <span className="w-1 h-1 rounded-full bg-amber-300" />
              {status}
            </span>
          ) : launched && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-teal-300 border border-teal-300/20 bg-teal-300/5 px-2 py-1 rounded-full uppercase tracking-wider">
              <span className="w-1 h-1 rounded-full bg-teal-300" />
              Launched
            </span>
          )}
        </div>
      </header>

      <p className="text-neutral-400 leading-relaxed">{description}</p>

      <ul className="space-y-3 text-sm text-neutral-300">
        {outcomes.map((o, i) => (
          <li key={i} className="flex items-baseline gap-3">
            <span className="font-mono text-teal-300/70 text-xs shrink-0">
              0{i + 1}
            </span>
            <span>{o}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between mt-2 pt-5 border-t hairline">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {tags.map((t) => (
            <span key={t} className="font-mono text-xs text-neutral-500">
              {t}
            </span>
          ))}
        </div>
        {hasLink ? (
          <span className="eyebrow text-neutral-300 group-hover:text-teal-300 transition-colors inline-flex items-center gap-2">
            {linkLabel || "View project"}
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              ↗
            </span>
          </span>
        ) : (
          <span className="eyebrow text-neutral-500 inline-flex items-center gap-2">
            Case study on request
          </span>
        )}
      </div>
    </>
  );

  const sharedClasses =
    "group bg-neutral-950 p-8 md:p-10 flex flex-col gap-6 hover:bg-neutral-900/60 transition-colors duration-300";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4, scale: 1.005 }}
      className={sharedClasses}
    >
      {hasLink ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-6 -m-8 md:-m-10 p-8 md:p-10 no-underline text-inherit"
        >
          {cardContent}
        </a>
      ) : (
        cardContent
      )}
    </motion.article>
  );
}
