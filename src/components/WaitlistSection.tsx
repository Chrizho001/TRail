import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Lock, Zap, Clock, Mail, Bell, Rocket } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type FormMode = "waitlist" | "newsletter";

const WaitlistSection = () => {
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState<FormMode>("waitlist");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      if (mode === "waitlist") {
        toast.success("Transmission received! Check your inbox for early access details.", {
          description: "You're on the list. First drop notifications incoming."
        });
      } else {
        toast.success("Signal locked in! You're now subscribed.", {
          description: "Weekly insights and updates incoming."
        });
      }
      setEmail("");
    }
  };

  const waitlistBenefits = [
    { icon: Zap, title: "Early Puzzle", desc: "First fragment access" },
    { icon: Lock, title: "Founder Drop", desc: "Exclusive transmission" },
    { icon: Clock, title: "Priority Invite", desc: "First-mover status" },
  ];

  const newsletterBenefits = [
    { icon: Bell, title: "Weekly Signals", desc: "Curated insights" },
    { icon: Rocket, title: "Launch Updates", desc: "Product announcements" },
    { icon: Mail, title: "Exclusive Content", desc: "Behind-the-scenes" },
  ];

  const benefits = mode === "waitlist" ? waitlistBenefits : newsletterBenefits;

  return (
    <section className="py-24 px-4 bg-transmission">
      <div className="container mx-auto max-w-6xl">
        {/* Main CTA */}
        <div className="text-center mb-16 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">
              <span className="text-cyber">Begin Your Run</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {mode === "waitlist" 
                ? "Get early puzzle access, first founder drop, and priority invite."
                : "Stay informed with weekly signals and exclusive TRAIL updates."}
            </p>
          </div>

          <Card className="max-w-2xl mx-auto bg-card border-cyber p-8 shadow-[var(--glow-cyber)]">
            {/* Toggle Tabs */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex bg-muted/30 rounded-full p-1 border border-border/50">
                <button
                  type="button"
                  onClick={() => setMode("waitlist")}
                  className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    mode === "waitlist"
                      ? "bg-primary text-primary-foreground shadow-[var(--glow-cyber)]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Rocket className="w-4 h-4" />
                    Early Access
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("newsletter")}
                  className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    mode === "newsletter"
                      ? "bg-primary text-primary-foreground shadow-[var(--glow-cyber)]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Newsletter
                  </span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="email"
                  placeholder="your.email@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-input border-cyber text-foreground font-mono"
                  required
                />
                <Button 
                  type="submit"
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[var(--glow-cyber)]"
                >
                  {mode === "waitlist" ? "Begin Your Run →" : "Subscribe →"}
                </Button>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 text-left">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <benefit.icon className="w-5 h-5 text-cyber flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-card-foreground">{benefit.title}</p>
                      <p className="text-xs text-card-foreground/60">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </form>
          </Card>
        </div>

        {/* Legal Footer */}
        <div className="mt-16 text-center">
          <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
            <span className="text-cyber font-bold">Pre-launch notice:</span> TRAIL Official Channel is in early access phase. 
            All features, timings, and access tiers subject to updates. This is a strategic intelligence layer, not financial advice. 
            Participate at your own discretion.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WaitlistSection;
