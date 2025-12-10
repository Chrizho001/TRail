import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Target, Users, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const ForEnterprise = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const cards = [
    {
      icon: Target,
      headline: "Own the Arena",
      summary: "Sponsor Club Wars with 1M+ engaged users. Get naming rights and first-mover cultural capital.",
      details: "Brand integration in VR Dome experiences, celebrity competitions, and leaderboard features. Founding sponsors get exclusive club partnerships. Lock your brand into ownership economics before it's mainstream."
    },
    {
      icon: Users,
      headline: "Train Your Workforce",
      summary: "Train 1,000 employees on ownership economics for the cost of one failed transaction.",
      details: "Your employees will interact with tokenized assets within 5 years. Track team performance, identify high-potential talent, and build organizational literacy in the ownership economy."
    },
    {
      icon: Sparkles,
      headline: "Co-Develop the Future",
      summary: "Join Arc 1-5 evolution (2026-2030). Category exclusivity available for first 20 institutions.",
      details: "We capture 100 billion behavioral events from 1-5M users. We don't know what patterns will emerge—but you'll own them when they do. Category exclusivity: one financial services, one real estate, one government partner."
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
              For Enterprise
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Sponsor the competition. Elevate your brand. Queue into the data layer.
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
              size="lg"
              className="bg-primary text-primary-foreground hover:brightness-110 hover:scale-105 transition-all duration-300 text-lg font-bold px-10 py-6 rounded-lg shadow-[0_4px_20px_hsl(var(--primary)/0.4)]"
              onClick={() => window.open('https://calendly.com', '_blank')}
            >
              Book a Pilot Session →
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ForEnterprise;
