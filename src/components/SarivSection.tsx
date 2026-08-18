import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Copy,
  Cpu,
  Fingerprint,
  Github,
  Globe2,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

interface ArchTab {
  id: string;
  name: string;
  badge: string;
  icon: React.ElementType;
  headline: string;
  description: string;
  points: string[];
  techStack: string[];
  accentColor: string;
}

const archTabs: ArchTab[] = [
  {
    id: "ai-triage",
    name: "Multimodal AI Triage",
    badge: "Gemini 2.5 Flash Engine",
    icon: Cpu,
    headline: "Sub-Second Multimodal Issue Classification & Fraud Filtering",
    description:
      "CivicOS ingests voice audio, camera photos, and text reports in Gujarati, Hindi, and English. The AI agent analyzes visual evidence, verifies image authenticity with perceptual hashing (pHash), extracts semantic severity (Low to Critical), and compiles an actionable municipal summary in under 800ms.",
    points: [
      "Structured Pydantic validation guarantees 100% deterministic schema output.",
      "Perceptual hashing (pHash) flags duplicate spam and synthetic image uploads.",
      "Automatic bilingual translation for ground-level municipal field crews.",
    ],
    techStack: ["Google Gemini 2.5", "Pydantic V2", "FastAPI", "AsyncIO", "pHash"],
    accentColor: "from-amber-500 to-orange-600",
  },
  {
    id: "spatial-gis",
    name: "PostGIS Spatial Engine",
    badge: "GeoAlchemy2 + PostGIS",
    icon: Globe2,
    headline: "Precision Cross-Boundary GIS Routing & Ward Allocation",
    description:
      "Every report is localized to exact PostGIS WGS84 coordinates. CivicOS computes spatial relationships against municipal ward polygons, road segments, and departmental jurisdictions, automatically resolving jurisdictional conflicts and coordinating multi-department field operations.",
    points: [
      "Real-time PostGIS polygon containment & boundary proximity queries.",
      "Cross-boundary road maintenance allocation between municipal bodies.",
      "Dynamic GeoJSON layer generation for city command center dashboards.",
    ],
    techStack: ["PostGIS", "GeoAlchemy2", "PostgreSQL", "Leaflet GIS", "Turf.js"],
    accentColor: "from-emerald-500 to-teal-600",
  },
  {
    id: "aadhaar-trust",
    name: "Zero-Knowledge Resident Trust",
    badge: "DPDP Act 2023 & UIDAI Compliant",
    icon: Fingerprint,
    headline: "Cryptographic Resident Verification Without Plaintext Aadhaar",
    description:
      "CivicOS integrates mathematical Verhoeff D5 dihedral checksum verification and salted HMAC-SHA256 zero-knowledge identity hashing. Plaintext Aadhaar numbers are never stored in the database, preserving 100% resident privacy while awarding elevated trust scoring to authentic citizen reports.",
    points: [
      "Verhoeff dihedral algorithm validates mathematical checksums client-side.",
      "Salted HMAC-SHA256 prevents duplicate accounts without storing PII.",
      "Compliant with Section 29 of Aadhaar Act 2016 & Section 6 of DPDP Act 2023.",
    ],
    techStack: ["Verhoeff D5", "HMAC-SHA256", "DigiLocker Gateway", "DPDP 2023"],
    accentColor: "from-cyan-500 to-blue-600",
  },
  {
    id: "platform-ops",
    name: "Command Center & Mobile",
    badge: "Next.js 15 + Expo React Native",
    icon: Layers,
    headline: "End-to-End Governance: Municipal Dashboard & Offline-First Citizen App",
    description:
      "CivicOS unifies city operations with a high-throughput Next.js 15 administrative command center and an offline-first Expo React Native mobile application for residents. Features 3-tier automatic SLA escalation, citizen feedback amendment loops, and live ticket tracking.",
    points: [
      "3-tier automated SLA escalation (Ward Junior Engineer -> Zonal EE -> Commissioner).",
      "Offline-first mobile SQLite queue with background synchronization.",
      "Verified resolution proof requiring citizen satisfaction before ticket closure.",
    ],
    techStack: ["Next.js 15", "React 19", "React Native", "Expo SDK", "Tailwind CSS"],
    accentColor: "from-violet-500 to-purple-600",
  },
];

const metrics = [
  { value: "< 800ms", label: "AI Multimodal Triage", icon: Zap },
  { value: "PostGIS", label: "Sub-Meter Spatial Routing", icon: MapPin },
  { value: "DPDP 2023", label: "Zero-Knowledge Trust", icon: ShieldCheck },
  { value: "3-Tier", label: "Automated SLA Escalation", icon: Activity },
];

export default function SarivSection() {
  const [activeTab, setActiveTab] = useState<string>("ai-triage");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const selectedArch = archTabs.find((t) => t.id === activeTab) || archTabs[0];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("officialsariv@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="sariv"
      className="relative overflow-hidden bg-gradient-to-b from-gray-950 via-zinc-900 to-black px-6 py-20 text-white md:px-12 md:py-28"
      aria-label="SARIV Platform & CivicOS Showcase"
    >
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            SARIV Enterprise Platform
          </div>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl">
            Autonomous Urban Systems <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
              & Intelligent GovTech OS
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300 md:text-xl">
            Founded by <strong className="text-white font-bold">Dhruval Bhinsara</strong>,{" "}
            <span className="font-bold text-amber-400">SARIV</span> builds high-reliability
            autonomous operating systems for smart cities and municipal governance, combining
            multimodal AI agents, PostGIS spatial computing, and zero-knowledge cryptography.
          </p>
        </motion.div>

        {/* Live Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
        >
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-amber-400" />
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="mt-4 font-mono text-2xl font-bold tracking-tight text-white md:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-medium text-zinc-400">
                  {metric.label}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Flagship Product Showcase: CivicOS */}
        <div className="mt-16 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-zinc-900/90 to-zinc-950/95 p-6 shadow-2xl backdrop-blur-2xl md:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white md:text-3xl">
                    CivicOS
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Flagship Municipal AI Operating System
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/DhruvalBhinsara1/CivicOS"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-zinc-200"
              >
                <Github className="h-4 w-4" />
                GitHub Repository
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="mailto:officialsariv@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <Mail className="h-4 w-4 text-amber-400" />
                SARIV Inquiries
              </a>
            </div>
          </div>

          {/* Interactive Architecture Tabs */}
          <div className="mt-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {archTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-amber-500 text-gray-950 shadow-lg shadow-amber-500/25 font-bold"
                        : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-gray-950" : "text-zinc-400"}`} />
                    {tab.name}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedArch.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="mt-6 grid gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8"
              >
                <div>
                  <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">
                    <Zap className="h-3 w-3" />
                    {selectedArch.badge}
                  </div>

                  <h4 className="mt-4 text-xl font-bold text-white md:text-2xl">
                    {selectedArch.headline}
                  </h4>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300 md:text-base">
                    {selectedArch.description}
                  </p>

                  <div className="mt-6 space-y-2.5">
                    {selectedArch.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-400" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/40 p-6">
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Core Technology Stack
                    </h5>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedArch.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono text-amber-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-xs text-amber-200/90">
                    <p className="font-semibold text-amber-300">⚡ Production Architecture</p>
                    <p className="mt-1 leading-relaxed text-zinc-300">
                      Engineered for high concurrency, zero downtime schema migrations, and real-time municipal telemetry.
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* SARIV Enterprise Contact Banner */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center md:flex-row md:text-left">
            <div>
              <p className="text-base font-bold text-white">
                Partner with SARIV or Explore Technical Collaboration
              </p>
              <p className="text-sm text-zinc-400">
                Direct enterprise inquiries for GovTech deployments, AI agent architecture, or research consulting.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                {copiedEmail ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    Copied officialsariv@gmail.com
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy officialsariv@gmail.com
                  </>
                )}
              </button>

              <a
                href="mailto:officialsariv@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-gray-950 transition hover:bg-amber-400"
              >
                <Mail className="h-3.5 w-3.5" />
                Email SARIV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
