import { Rocket, Zap, Globe, TrendingUp, Brain, Layers } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

interface Phase {
  label: string;
  title: string;
  bullets: string[];
  bottomLine: string;
  icon: React.ElementType;
}

const phases: Phase[] = [
  {
    label: "PHASE 1 — IGNITION (NOW → Q1 2026)",
    title: "The Hype Engine",
    bullets: [
      "5,000+ daily participants in the TRAIL Airdrop",
      "90,000+ community members",
      "400,000+ total impressions",
      "Growing creator involvement",
      "XPdrop ecosystem (tasks, shares, referrals)",
      "Waitlist heat-building cycle",
    ],
    bottomLine: "Milestone → 100K+ community & 10K+ daily participants before Beta.",
    icon: Rocket,
  },
  {
    label: "PHASE 2 — BETA LAUNCH (Q1 2026)",
    title: "TRAIL Comes Alive",
    bullets: [
      "Release of TRAIL on Telegram Mini App",
      "Auctions v1 (Flash, First-Click, Standard)",
      "Puzzle City (Levels 1–5)",
      "Amin Guidance System",
      "Clubs v1",
      "Creator Tools v1",
      "Enhanced XP Engine",
      "Full waitlist migration",
    ],
    bottomLine: "Goal → Stability, retention, and culture testing.",
    icon: Zap,
  },
  {
    label: "PHASE 3 — FULL LAUNCH (Q1 → Q2 2026)",
    title: "The World Opens",
    bullets: [
      "Global release",
      "TRAIL HQ official opening (Dubai)",
      "TRAIL VR Dome launch",
      "Season 1 Auctions",
      "Puzzle City (Levels 6–10)",
      "XP Seasons start",
      "Club Wars (public & celebrity)",
      "Store launch (cosmetics, badges, frames)",
      "Creator Spotlight Season 0",
    ],
    bottomLine: "Launch Targets → 500K–1M users, 1.5M+ bids, 200K+ puzzle clears.",
    icon: Globe,
  },
  {
    label: "PHASE 4 — ARC ONE (2026 → 2027)",
    title: "The Expansion Era",
    bullets: [
      "1M → 5M total users",
      "10B → 100B data points collected",
      "Creator Seasons & Auction Championships",
      "Daily auctions + competitive events",
      "Puzzle City expansions",
      "Tribe formation patterns",
      "Emotional and competitive signatures",
    ],
    bottomLine: "Goal → Full density for the intelligence engine.",
    icon: TrendingUp,
  },
  {
    label: "PHASE 5 — ARC TWO (2027 → 2028)",
    title: "The Intelligence Layer",
    bullets: [
      "Influence Graphs",
      "Tribe Prediction Models",
      "Cultural clustering",
      "Creator impact weighting",
      "Emotional volatility mapping",
      "Behavioral correlation engines",
    ],
    bottomLine: "Goal → Turn TRAIL into a cultural engine.",
    icon: Brain,
  },
  {
    label: "PHASE 6 — ARC 3–5 (2028 → 2030)",
    title: "The Behavioral Future",
    bullets: [
      "ARC 3 — Infrastructure Layer: Simulation-as-a-Service, Creator + brand modeling tools",
      "ARC 4 — Cultural OS: Reputation graph, Influence scoring, User behavioral credentials",
      "ARC 5 — Predictive Engine: Cultural forecasting, Attention trends, Volatility prediction",
    ],
    bottomLine: "Goal → TRAIL becomes a predictive cultural infrastructure.",
    icon: Layers,
  },
];

const RoadmapSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setVisibleCards((prev) => new Set([...prev, index]));
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    const cards = sectionRef.current?.querySelectorAll("[data-index]");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #02050A 0%, #0B0E14 100%)",
        paddingTop: "120px",
        paddingBottom: "120px",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* BLOCK 01 — SECTION TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Where TRAIL Is Going Next
          </h2>
          <p className="text-foreground/70 text-base md:text-lg max-w-2xl mx-auto mb-6">
            A transparent look at how TRAIL evolves from today's hype phase into a global cultural engine.
          </p>
          <div className="w-[60px] h-[2px] bg-primary mx-auto" />
        </div>

        {/* BLOCK 02 — ROADMAP TIMELINE */}
        <div className="relative">
          {/* Vertical timeline line - desktop only */}
          <div className="hidden lg:block absolute left-[140px] top-0 bottom-0 w-px bg-primary/20" />

          <div className="space-y-[60px]">
            {phases.map((phase, index) => (
              <PhaseCard
                key={index}
                phase={phase}
                index={index}
                isVisible={visibleCards.has(index)}
              />
            ))}
          </div>
        </div>

        {/* BLOCK 09 — CTA BAR */}
        <div className="mt-20 text-center">
          <p className="text-foreground text-xl md:text-2xl font-semibold mb-2">
            This is only the beginning.
          </p>
          <p className="text-foreground/70 text-base mb-8">
            Join the next phase of TRAIL.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              <Link to="/waitlist">Begin Your Run</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary/50 text-foreground hover:bg-primary/10 px-8"
            >
              <Link to="/creators">Become a Creator</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface PhaseCardProps {
  phase: Phase;
  index: number;
  isVisible: boolean;
}

const PhaseCard = ({ phase, index, isVisible }: PhaseCardProps) => {
  const Icon = phase.icon;

  return (
    <div
      data-index={index}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Desktop: Side-by-side layout */}
      <div className="hidden lg:flex items-start gap-8">
        {/* Left Label */}
        <div className="w-[140px] shrink-0 pt-6 text-right">
          <div className="relative">
            {/* Timeline dot */}
            <div className="absolute right-[-24px] top-1 w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.6)]" />
            <span className="text-xs font-mono text-primary/80 uppercase tracking-wider leading-tight block">
              {phase.label}
            </span>
          </div>
        </div>

        {/* Card */}
        <div
          className="flex-1 rounded-[22px] p-6 transition-all duration-300 hover:-translate-y-1"
          style={{
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid hsl(var(--primary) / 0.25)",
            backdropFilter: "blur(8px)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 8px 32px hsl(var(--primary) / 0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Icon className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-bold text-foreground">{phase.title}</h3>
          </div>
          <ul className="space-y-2 mb-4">
            {phase.bullets.map((bullet, i) => (
              <li key={i} className="text-foreground/80 text-sm flex items-start gap-2">
                <span className="text-primary mt-1.5 text-xs">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-primary/20">
            <p className="text-primary text-sm font-medium">{phase.bottomLine}</p>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet: Stacked layout */}
      <div className="lg:hidden">
        <div
          className="rounded-[22px] p-5 transition-all duration-300"
          style={{
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid hsl(var(--primary) / 0.25)",
            backdropFilter: "blur(8px)",
          }}
        >
          {/* Phase label at top */}
          <span className="text-xs font-mono text-primary/80 uppercase tracking-wider block mb-3">
            {phase.label}
          </span>
          <div className="flex items-center gap-3 mb-4">
            <Icon className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-foreground">{phase.title}</h3>
          </div>
          <ul className="space-y-2 mb-4">
            {phase.bullets.map((bullet, i) => (
              <li key={i} className="text-foreground/80 text-sm flex items-start gap-2">
                <span className="text-primary mt-1.5 text-xs">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-primary/20">
            <p className="text-primary text-sm font-medium">{phase.bottomLine}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapSection;
