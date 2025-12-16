import React, { useState } from "react";
import { Gamepad2, DollarSign, Zap, ChevronDown } from "lucide-react";
import { Button } from "../components/ui/button";
import "../styles/Pages.css";

const ForCreators = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const cards = [
    {
      icon: Gamepad2,
      headline: "Mobilize Your Community",
      summary: "Launch a Club War in 48 hours. Earn revenue share from ticket sales and partnerships.",
      details: " "
    },
    {
      icon: DollarSign,
      headline: "Get Paid for Content",
      summary: "Tiered rewards from Bronze (1K views) to Diamond (1M+ views). Templates provided.",
      details: " "
    },
    {
      icon: Zap,
      headline: "Co-Own the Arena",
      summary: "Revenue sharing on sales, merchandise, and sponsorships. Equity for long-term partners.",
      details: " "
    }
  ];

  return (
    <div className="pages-root persona-page for-creators-page bg-background">
      <section className="py-20 md:py-24 border-t border-border/30">
        <div className="container mx-auto max-w-6xl px-5">
          { }
          <div className="text-center mb-16">
            <h1 className="text-primary display-heading">For Creators</h1>
            <p className="subtitle">
              Build sponsor-ready fandoms. Launch Club Wars in 48 hours. Turn engagement into revenue.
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

         
        </div>
      </section>
    </div>
  );
};

export default ForCreators;