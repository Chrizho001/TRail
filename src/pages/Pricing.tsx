import { useState, useEffect } from "react";
import { Check } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
const Pricing = () => {
  const [theme, setTheme] = useState<'green' | 'cyan'>('green');

  useEffect(() => {
    const savedTheme = localStorage.getItem('trail-theme') as 'green' | 'cyan' | null;
    if (savedTheme) setTheme(savedTheme);

    const handleThemeChange = (e: CustomEvent) => setTheme(e.detail.theme || e.detail);
    window.addEventListener('themeChange', handleThemeChange as EventListener);
    return () => window.removeEventListener('themeChange', handleThemeChange as EventListener);
  }, []);

  const tiers = [
    {
      name: "Free Tier",
      price: "$0",
      period: "",
      subtitle: "CORE ACCESS",
      features: [
        "6 auction types",
        "Primary & Secondary marketplace",
        "Tutorials Levels 1-5",
        "Club membership (Silver tier min)",
        "Puzzle progression (all 10 landmarks)",
        "Basic Amin guidance"
      ],
      highlighted: false,
      borderStyle: "border-dashed"
    },
    {
      name: "XP Booster",
      price: "$4.99",
      period: "/month",
      subtitle: "PROGRESSION ACCELERATOR",
      features: [
        "2x XP multiplier on all activities",
        "Faster tier progression",
        "Enhanced streak bonuses"
      ],
      highlighted: false,
      borderStyle: "border-dashed"
    },
    {
      name: "Premium",
      price: "$19.99",
      period: "/month",
      annualPrice: "or $15.99/month annual",
      subtitle: "FULL EXPERIENCE",
      features: [
        "Everything in Free + XP Booster",
        "Advanced tutorials (Levels 6-10)",
        "Exclusive Amin reactions & animations",
        "Priority auction access",
        "Club creation rights (Gold tier)",
        "Premium badge display"
      ],
      highlighted: true,
      borderStyle: "border-solid"
    },
    {
      name: "Founders Edition",
      price: "$499.99",
      period: "",
      oneTime: "one-time payment",
      subtitle: "ELITE STATUS",
      features: [
        "Permanent Premium access",
        "VIP status across all features",
        "Genesis Club qualification pathway",
        "Founder-exclusive transmissions",
        'Profile badge: "OG Founder"',
        { text: "No recurring fees, ever", highlight: true }
      ],
      highlighted: false,
      borderStyle: "border-solid"
    }
  ];

  return (
    <div className={`min-h-screen bg-background text-foreground ${theme}`}>
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Choose Your <span className="text-primary">Access Level</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The earlier you move, the more you see. Select the tier that matches your ambition.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {tiers.map((tier) => (
              <Card 
                key={tier.name}
                className={`relative ${tier.borderStyle} border-primary/50 ${
                  tier.highlighted ? 'border-primary' : ''
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded">
                      POPULAR
                    </span>
                  </div>
                )}
                
                <CardHeader className="pb-2">
                  <h3 className="text-xl font-bold">{tier.name}</h3>
                  
                  <div className="mb-1">
                    <span className="text-4xl font-bold text-primary">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                  </div>
                  
                  {tier.oneTime && (
                    <p className="text-sm text-muted-foreground">{tier.oneTime}</p>
                  )}
                  
                  {tier.annualPrice && (
                    <p className="text-sm text-muted-foreground italic">{tier.annualPrice}</p>
                  )}
                  
                  <p className="text-xs font-mono text-muted-foreground tracking-wider pt-2">
                    {tier.subtitle}
                  </p>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3">
                    {tier.features.map((feature, i) => {
                      const isObject = typeof feature === 'object';
                      const text = isObject ? feature.text : feature;
                      const isHighlight = isObject && feature.highlight;
                      
                      return (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          <span className={isHighlight ? 'font-bold text-primary' : ''}>
                            {text}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Pricing;
