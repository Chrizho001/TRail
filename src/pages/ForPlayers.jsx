import React, { useState } from "react";
import { Target, Trophy, Zap, ChevronDown } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import "../styles/Pages.css";

const ForPlayers = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const cards = [
    {
      icon: Target,
      headline: "Start Your Journey",
      summary: "10 tutorial levels tied to global landmarks. Master the fundamentals before competitive play.",
      details: " "
    },
    {
      icon: Trophy,
      headline: "Climb the Ranks",
      summary: "Earn XP through auctions, puzzles, and Club Wars. Compete against 1M+ players globally.",
      details: " "
    },
    {
      icon: Zap,
      headline: "Build Your Legacy",
      summary: "Join clubs with up to 50 members. Compete in Club Wars for territorial control.",
      details: " "
    }
  ];

  return (
    <div className="pages-root persona-page for-players-page bg-background">
      <section className="py-20 md:py-24 border-t border-border/30">
        <div className="container mx-auto max-w-6xl px-5">
          { }
          <div className="text-center mb-16">
            <h1 className="text-primary display-heading">
              For Players
            </h1>
            <p className="subtitle">
              Learn ownership economics through competition. Climb the leaderboard. Dominate the arena.
            </p>
          </div>

          { }
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {cards.map((card, index) => (
              <div
                key={index}
                className="card"
              >
                <card.icon className="h-9 w-9 text-primary mb-5" />
                <h3 className="card-title">
                  {card.headline}
                </h3>
                <p className="card-body">
                  {card.summary}
                </p>
                
                { }
                <div className="mt-auto">
                  
                  
                  <div className={`overflow-hidden transition-all duration-300 ${expandedCard === index ? "max-h-40 mt-4" : "max-h-0"}`}>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed border-t border-border/50 pt-4">
                      {card.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          
        </div>
      </section>
    </div>
  );
};

export default ForPlayers;