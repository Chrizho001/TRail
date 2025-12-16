import React, { useState } from "react";
import { Target, Users, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "../components/ui/button";
import "../styles/Pages.css";

const ForEnterprise = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const cards = [
    {
      icon: Target,
      headline: "Own the Arena",
      summary: "Sponsor Club Wars with 1M+ engaged users. Get naming rights and first-mover cultural capital.",
      details: " "
    },
    {
      icon: Users,
      headline: "Train Your Workforce",
      summary: "Train 1,000 employees on ownership economics for the cost of one failed transaction.",
      details: " "
    },
    {
      icon: Sparkles,
      headline: "Co-Develop the Future",
      summary: "Join Arc 1-5 evolution (2026-2030). Category exclusivity available for first 20 institutions.",
      details: " "
    }
  ];

  return (
    <div className="pages-root persona-page for-enterprise-page bg-background">
      <section className="py-20 md:py-24 border-t border-border/30">
        <div className="container mx-auto max-w-6xl px-5">
          { }
          <div className="text-center mb-16">
            <h1 className="text-primary display-heading">For Enterprise</h1>
            <p className="subtitle">
              Sponsor the competition. Elevate your brand. Queue into the data layer.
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
                <h3 className="card-title">{card.headline}</h3>
                <p className="card-body">{card.summary}</p>

                <div className="mt-auto">
                 

                  <div className={`overflow-hidden transition-all duration-300 ${expandedCard === index ? 'max-h-40 mt-4' : 'max-h-0'}`}>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed border-t border-border/50 pt-4">
                      {card.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          { }
          <div className="text-center mt-12">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:brightness-110 hover:scale-105 transition-all duration-300 text-lg font-bold px-10 py-6 rounded-lg shadow-[0_4px_20px_hsl(var(--primary)/0.4)]"
              onClick={() => window.open('https://calendly.com', '_blank')}
            >
              Book a Pilot Session →
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ForEnterprise;