import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Target, Trophy, Zap, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";

const ForPlayers = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const cards = [
    {
      icon: Target,
      headline: "Start Your Journey",
      summary: "10 tutorial levels tied to global landmarks. Master the fundamentals before competitive play.",
      details: "Learn auction mechanics, puzzle solving, and club dynamics. Track your progress, unlock achievements, and master the fundamentals before entering competitive play."
    },
    {
      icon: Trophy,
      headline: "Climb the Ranks",
      summary: "Earn XP through auctions, puzzles, and Club Wars. Compete against 1M+ players globally.",
      details: "Premium players unlock 2-6× XP multipliers. Top 100 players get exclusive badges and early access to founder drops."
    },
    {
      icon: Zap,
      headline: "Build Your Legacy",
      summary: "Join clubs with up to 50 members. Compete in Club Wars for territorial control.",
      details: "Top clubs unlock VR Dome experiences, celebrity partnerships, and governance rights in the platform."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <section className="py-20 md:py-24 border-t border-border/30">
        <div className="container mx-auto max-w-6xl px-5">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              For Players
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Learn ownership economics through competition. Climb the leaderboard. Dominate the arena.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-card border border-primary/30 rounded-xl p-8 transition-all duration-300 hover:shadow-[0_8px_30px_hsl(var(--primary)/0.15)] hover:border-primary flex flex-col"
              >
                <card.icon className="h-9 w-9 text-primary mb-5" />
                <h3 className="text-2xl font-semibold text-card-foreground mb-3">
                  {card.headline}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground mb-4">
                  {card.summary}
                </p>
                
                {/* Expandable Details */}
                <div className="mt-auto">
                  <button
                    onClick={() => setExpandedCard(expandedCard === index ? null : index)}
                    className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                  >
                    {expandedCard === index ? "Show less" : "See more"}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${expandedCard === index ? "rotate-180" : ""}`} />
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ${expandedCard === index ? "max-h-40 mt-4" : "max-h-0"}`}>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed border-t border-border/50 pt-4">
                      {card.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:brightness-110 hover:scale-105 transition-all duration-300 text-lg font-bold px-10 py-6 rounded-lg shadow-[0_4px_20px_hsl(var(--primary)/0.4)]"
            >
              <Link to="/waitlist">Begin Your Run →</Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ForPlayers;
