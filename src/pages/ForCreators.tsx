import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Gamepad2, DollarSign, Zap, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const ForCreators = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const cards = [
    {
      icon: Gamepad2,
      headline: "Mobilize Your Community",
      summary: "Launch a Club War in 48 hours. Earn revenue share from ticket sales and partnerships.",
      details: "Invite your audience, set the stakes, track engagement in real-time. Demonstrate repeat participation metrics that sponsors actually care about."
    },
    {
      icon: DollarSign,
      headline: "Get Paid for Content",
      summary: "Tiered rewards from Bronze (1K views) to Diamond (1M+ views). Templates provided.",
      details: "Create content about TRAIL, earn PBT and XP boosts based on views, referrals, and engagement. Content templates, caption frameworks, and clips provided. Top creators get equity compensation."
    },
    {
      icon: Zap,
      headline: "Co-Own the Arena",
      summary: "Revenue sharing on sales, merchandise, and sponsorships. Equity for long-term partners.",
      details: "Partner with TRAIL for exclusive celebrity Wars, branded clubs, and VR Dome experiences. Shape the platform's cultural direction."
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
              For Creators
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Build sponsor-ready fandoms. Launch Club Wars in 48 hours. Turn engagement into revenue.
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
              onClick={() => window.open('https://forms.google.com', '_blank')}
            >
              Apply for Creator Program →
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ForCreators;
