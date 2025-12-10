import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Radio, Eye, Trophy, HelpCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      icon: Radio,
      title: "Subscribe & Authenticate",
      action: "Initiate: Join the broadcast (no chat noise)",
      description: "One-way transmission layer. Timestamp-verified signals only. No spam, no debates, pure intel.",
      code: "playtrail.so/waitlist → Receive channel invite on beta launch",
      detail: "Action: playtrail.so/waitlist → Receive channel invite on beta launch"
    },
    {
      number: "02",
      icon: Eye,
      title: "Receive & Recon",
      action: "Preview auction → Set bid timer → Prepare positioning",
      description: "All alerts UTC-timestamped. Calendar export included. 24-hour recon window minimum.",
      code: "if (alert.type === 'AUCTION') {\n  calendar.add(timestamp);\n  recon.run(asset_id);\n}",
      detail: "Mission parameters: UTC timestamps, calendar export, 24h recon window"
    },
    {
      number: "03",
      icon: Trophy,
      title: "Execute & Share",
      action: "Claim status, post proof, climb leaderboard",
      description: "Badge unlocked → Profile display. Leaderboard position → Social proof. Genesis pathway → Exclusive access.",
      code: "claim.execute() → badge.download() → share.post()",
      detail: "Sharing toolkit: Download badge graphics, export clips, tag @trailbypartbuy"
    }
  ];

  return (
    <section className="py-24 px-4 bg-transmission">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">
            Your tactical playbook: <span className="text-cyber">72 hours to first claim</span>
          </h2>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <Card key={index} className="bg-card border-cyber p-8 hover:shadow-[var(--glow-cyber)] transition-all">
              <div className="grid md:grid-cols-[auto,1fr] gap-8 items-start">
                {/* Step Number & Icon */}
                <div className="flex flex-col items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-cyber flex items-center justify-center">
                    <span className="text-cyber text-2xl font-bold font-mono">{step.number}</span>
                  </div>
                  <step.icon className="w-8 h-8 text-cyber" />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">{step.title}</h3>
                    <p className="text-cyber font-semibold">{step.action}</p>
                  </div>

                  <p className="text-card-foreground/70">{step.description}</p>

                  {/* Code Snippet */}
                  <div className="bg-transmission border border-cyber/30 rounded-lg p-4 font-mono">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-primary">$</span>
                      <span className="text-xs text-card-foreground/60">DIRECTIVE</span>
                    </div>
                    <code className="text-cyber text-sm">{step.code}</code>
                  </div>

                  <p className="text-sm text-card-foreground/70 italic">{step.detail}</p>
                </div>
              </div>

              {/* Connecting Line (except last) */}
              {index < steps.length - 1 && (
                <div className="flex justify-center mt-8">
                  <div className="w-px h-8 bg-gradient-to-b from-cyber to-transparent"></div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* FAQ Preview Card */}
        <div className="mt-12">
          <Card className="bg-card border-cyber p-8 hover:shadow-[var(--glow-cyber)] transition-all">
            <div className="grid md:grid-cols-[auto,1fr,auto] gap-6 items-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-cyber flex items-center justify-center flex-shrink-0">
                <HelpCircle className="w-8 h-8 text-cyber" />
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-card-foreground mb-2">
                  Advanced TRAIL FAQ
                </h3>
                <p className="text-card-foreground/70">
                  15 system-layer questions. Understand coordination, competition, and information asymmetry at the core of TRAIL.
                </p>
                <p className="text-sm text-cyber mt-2 font-mono">
                  For smart users, power players, analysts, strategists →
                </p>
              </div>

              <Link to="/faq">
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[var(--glow-cyber)] group"
                >
                  Read FAQ
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;
