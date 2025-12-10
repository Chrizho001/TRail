import { Card } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import signalComparison from "@/assets/signal-comparison.jpg";

const ProblemSection = () => {
  const painPoints = [
    {
      scenario: "Timing Failure",
      question: "When badges drop in November, will you be 2 minutes late scrolling through noisy chats?"
    },
    {
      scenario: "Fragmented Intel",
      question: "While others refresh random Telegrams, you could have timed auction windows queued in your calendar."
    },
    {
      scenario: "Access Hierarchy",
      question: "Genesis Club invites go to those who moved first — will you be watching from Bronze tier?"
    },
    {
      scenario: "Signal vs Noise",
      question: "Fragmented signals = missed positioning. One broadcast feed = complete recon."
    }
  ];

  return (
    <section className="py-24 px-4 bg-transmission">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">
            You vs The Herd: <span className="text-destructive">Where most players lose</span>
          </h2>
        </div>

        {/* Comparison Visual */}
        <div className="mb-16 max-w-4xl mx-auto">
          <img 
            src={signalComparison} 
            alt="Clean TRAIL broadcast versus noisy chat comparison"
            className="w-full rounded-lg border border-cyber shadow-[var(--glow-cyber)]"
          />
          <div className="grid md:grid-cols-2 gap-4 mt-4 text-center">
            <div className="bg-destructive/10 border border-destructive/30 rounded p-3">
              <p className="font-mono text-xs text-destructive">NOISY CHAT: Signal buried in spam</p>
            </div>
            <div className="bg-primary/10 border border-cyber/30 rounded p-3">
              <p className="font-mono text-xs text-cyber">TRAIL BROADCAST: Clean, timestamped, actionable</p>
            </div>
          </div>
        </div>

        {/* Pain Points Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {painPoints.map((point, index) => (
            <Card key={index} className="bg-card border-destructive/30 p-6 space-y-3">
              <h3 className="font-bold text-lg text-cyber">{point.scenario}</h3>
              <p className="text-sm text-card-foreground">{point.question}</p>
            </Card>
          ))}
        </div>

        {/* Cost Callout */}
        <div className="max-w-3xl mx-auto mb-12 bg-destructive/5 border-l-4 border-destructive p-6 rounded">
          <h3 className="font-bold text-lg mb-4 text-destructive">What delays cost you:</h3>
          <ul className="space-y-2 text-sm text-card-foreground/70">
            <li>• Lost leaderboard positions</li>
            <li>• Missed limited badges</li>
            <li>• Zero social proof to share</li>
            <li>• Always reacting, never positioned</li>
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center bg-card border border-cyber rounded-lg p-8 space-y-4">
          <p className="text-xl font-bold text-card-foreground">
            The herd scrambles. You execute.
          </p>
          <p className="text-lg md:text-xl">
            <span className="text-cyber font-bold">Stop preparing to refresh. Start positioning for launch.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
