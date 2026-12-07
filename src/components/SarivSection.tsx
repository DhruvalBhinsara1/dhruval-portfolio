import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Cpu,
  Fingerprint,
  Github,
  Globe2,
  Layers,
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
}

const archTabs: ArchTab[] = [
  {
    id: "ai-triage",
    name: "Multimodal AI Triage",
    badge: "Gemini 2.5 Flash Engine",
    icon: Cpu,
    headline: "Classifies and verifies complaints",
    description:
      "Residents submit photos and text in Gujarati, Hindi, or English. Gemini classifies the issue type, checks if the photo is fake (pHash), sets urgency, and writes a report. Takes under a second.",
    points: [
      "Pydantic schemas so the output is always structured JSON.",
      "pHash flags duplicate and fake photo uploads.",
      "Auto-translates reports for field crews in multiple languages.",
    ],
    techStack: ["Google Gemini 2.5", "Pydantic V2", "FastAPI", "AsyncIO", "pHash"],
  },
  {
    id: "spatial-gis",
    name: "PostGIS Spatial Engine",
    badge: "GeoAlchemy2 + PostGIS",
    icon: Globe2,
    headline: "Maps complaints to the right ward",
    description:
      "Each complaint is pinned to coordinates. PostGIS checks which ward polygon it falls in, which department owns it, and handles edge cases where roads cross ward boundaries.",
    points: [
      "PostGIS polygon containment and proximity queries.",
      "Handles roads that cross ward boundaries between municipal bodies.",
      "Generates GeoJSON layers for the command center map.",
    ],
    techStack: ["PostGIS", "GeoAlchemy2", "PostgreSQL", "Leaflet GIS", "Turf.js"],
  },
  {
    id: "aadhaar-trust",
    name: "Zero-Knowledge Resident Trust",
    badge: "DPDP Act 2023 & UIDAI Compliant",
    icon: Fingerprint,
    headline: "Verify residents without storing their Aadhaar number",
    description:
      "Validates the Aadhaar number format client-side (Verhoeff checksum), then hashes it with HMAC-SHA256 server-side. The actual number is never stored \u2014 just enough to prevent duplicate accounts.",
    points: [
      "Verhoeff checksum validates the number format before submission.",
      "HMAC-SHA256 hash prevents duplicate accounts without storing the number.",
      "Compliant with Aadhaar Act 2016 and DPDP Act 2023.",
    ],
    techStack: ["Verhoeff D5", "HMAC-SHA256", "DigiLocker Gateway", "DPDP 2023"],
  },
  {
    id: "platform-ops",
    name: "Command Center & Mobile",
    badge: "Next.js 15 + Expo React Native",
    icon: Layers,
    headline: "Admin dashboard + resident app",
    description:
      "Next.js dashboard for city officials, React Native app for residents. Works offline \u2014 queues reports in SQLite and syncs when back online. 3-tier SLA escalation if complaints aren't resolved.",
    points: [
      "Escalates automatically: Ward Engineer \u2192 Zonal EE \u2192 Commissioner.",
      "Offline SQLite queue with background sync.",
      "Citizens confirm the fix before the ticket closes.",
    ],
    techStack: ["Next.js 15", "React 19", "React Native", "Expo SDK", "Tailwind CSS"],
  },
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
      className="relative w-full bg-[#272729] text-white py-14 md:py-16 px-6 md:px-12"
      aria-label="CivicOS System Architecture"
    >
      <div className="max-w-[1020px] mx-auto flex flex-col items-center text-center">
        {/* Category Lead */}
        <p className="text-[13px] font-semibold text-[#2997ff] uppercase tracking-[0.16em] mb-3">
          Featured Architecture
        </p>

        {/* Display Headline */}
        <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-semibold tracking-[-0.28px] leading-[1.08] text-white mb-4 max-w-4xl">
          CivicOS.
        </h2>

        {/* Lead paragraph */}
        <p className="text-[17px] md:text-[21px] font-normal leading-[1.4] text-[#cccccc] max-w-2xl mb-8">
          AI-powered municipal operations platform — multimodal Gemini triage, PostGIS spatial ward routing, and zero-knowledge resident verification.
        </p>

        {/* CTAs in Apple signature style */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a
            href="https://webcivicos.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="apple-btn-primary apple-press"
          >
            <Globe2 className="h-4 w-4" />
            Live Platform
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href="https://github.com/DhruvalBhinsara1/CivicOS"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#2997ff] text-[#2997ff] px-[22px] py-[11px] text-[17px] font-normal tracking-[-0.374px] inline-flex items-center gap-2 hover:bg-[#2997ff]/10 apple-press"
          >
            <Github className="h-4 w-4" />
            CivicOS Repo
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Technical Showcase Card */}
        <div className="w-full text-left bg-[#2a2a2c] rounded-[18px] border border-[#38383a] p-6 md:p-10">
          {/* Subheader */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#38383a] pb-6 mb-8">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2997ff]">
                Core Product
              </span>
              <h3 className="text-[28px] font-semibold text-white tracking-tight mt-0.5">
                CivicOS
              </h3>
              <p className="text-[15px] text-[#cccccc] mt-1">
                Complaint management system for city governments
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#1d1d1f] hover:bg-[#333333] text-white px-3.5 py-2 text-[13px] font-normal border border-[#444446] apple-press"
              >
                {copiedEmail ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2997ff]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    officialsariv@gmail.com
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Architecture Selector Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {archTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-normal transition-all apple-press ${
                    isActive
                      ? "bg-[#0066cc] text-white"
                      : "bg-[#202022] text-[#cccccc] hover:bg-[#333335] hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* Tab Content Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedArch.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid gap-8 md:grid-cols-[1.3fr_0.9fr] items-start"
            >
              <div>
                <span className="text-[13px] font-medium text-[#2997ff] bg-[#2997ff]/10 px-3 py-1 rounded-full inline-block mb-3">
                  {selectedArch.badge}
                </span>

                <h4 className="text-[22px] font-semibold text-white tracking-tight mt-2">
                  {selectedArch.headline}
                </h4>

                <p className="text-[16px] leading-[1.5] text-[#cccccc] mt-3">
                  {selectedArch.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {selectedArch.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[15px] text-[#cccccc]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2997ff] mt-2 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#1d1d1f] rounded-[14px] border border-[#38383a] p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7a7a7a]">
                  Tech stack
                </p>

                <div className="flex flex-wrap gap-2 mt-3 mb-6">
                  {selectedArch.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[6px] bg-[#272729] border border-[#3d3d3f] text-[#ffffff] px-2.5 py-1 text-[13px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="border-t border-[#38383a] pt-4 flex items-center justify-end text-[13px] text-[#cccccc]">
                  <a
                    href="https://github.com/DhruvalBhinsara1/CivicOS"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2997ff] hover:underline inline-flex items-center gap-1 font-normal"
                  >
                    View Source
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
