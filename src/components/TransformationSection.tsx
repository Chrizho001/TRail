import { Card } from "@/components/ui/card";
import { Circle, Zap, Trophy, Shield } from "lucide-react";

const TransformationSection = () => {
  const stats = [
    { label: "Waitlist Members", value: "12K" },
    { label: "Signals Sent", value: "850K" },
    { label: "Success Rate", value: "94%" },
    { label: "Avg Time Saved", value: "2.5H" }
  ];

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Circle className="w-5 h-5 text-black fill-black" />
              </div>
              <div>
                <p className="text-4xl font-black text-foreground leading-none">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Feature Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          
          {/* Left Card - Neon Green */}
          <Card className="bg-primary border-0 rounded-[2.5rem] p-10 relative overflow-hidden min-h-[450px] flex flex-col justify-between">
            <div className="relative z-10">
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                COMPETE FIRST!
              </h3>
              <p className="text-black/70 text-sm mb-8 max-w-sm leading-relaxed">
                Begin your run now. Stack XP through referrals. Get auction alerts 2-4 hours before public drops.
              </p>
            </div>
            
            {/* Giant emphasized text - centered */}
            <div className="relative z-10 my-auto">
              <p className="text-[6rem] md:text-[8rem] font-black text-black leading-[0.85] tracking-tighter text-center">
                2-4HR
              </p>
              <p className="text-3xl md:text-4xl font-black text-black uppercase tracking-tight text-center mt-2">
                EARLY ACCESS
              </p>
            </div>
            
            {/* Bottom branding */}
            <div className="relative z-10 flex items-center justify-center gap-4 flex-wrap">
              <span className="text-black/50 text-sm font-bold">TRAIL</span>
              <span className="text-black/30">~</span>
              <span className="text-black/50 text-sm font-bold">AUCTIONS</span>
              <span className="text-black/30">~</span>
              <Zap className="w-4 h-4 text-black/50" />
            </div>
          </Card>

          {/* Right Card - Purple */}
          <Card className="bg-[#A855F7] border-0 rounded-[2.5rem] p-10 relative overflow-hidden min-h-[450px]">
            <div className="relative z-10">
              <h3 className="text-2xl font-black text-white mb-3 uppercase">
                EARN STATUS,<br />PROVE IT.
              </h3>
              <p className="text-white/80 text-sm mb-12 max-w-sm leading-relaxed">
                With TRAIL, every win is timestamped, verifiable, shareable. No FOMO, just proof.
              </p>
              
              <div className="space-y-4">
                <button className="w-full bg-white/25 backdrop-blur-sm rounded-2xl px-8 py-5 border border-white/40 flex items-center gap-4 hover:bg-white/30 transition-colors">
                  <Shield className="w-6 h-6 text-white flex-shrink-0" />
                  <p className="text-white font-black text-lg uppercase tracking-wide">VERIFIED BADGES</p>
                </button>
                <button className="w-full bg-white/25 backdrop-blur-sm rounded-2xl px-8 py-5 border border-white/40 flex items-center gap-4 hover:bg-white/30 transition-colors">
                  <Trophy className="w-6 h-6 text-white flex-shrink-0" />
                  <p className="text-white font-black text-lg uppercase tracking-wide">LEADERBOARD</p>
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom Feature Card - Dark Theme */}
        <div className="grid gap-6">
          {/* Performance Card - Dark */}
          <Card className="bg-[#1a1a1a] border-border rounded-[2.5rem] p-10 relative overflow-hidden">
            <h4 className="text-3xl font-black text-white mb-3 uppercase">TRACK THE RUN?</h4>
            <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
              Every action is timestamped and verifiable. With TRAIL, compete or watch, the transparency never stops.
            </p>
            
            <div className="space-y-6">
              <div>
                <p className="text-base font-black text-white uppercase mb-2 tracking-wide">LEADERBOARD</p>
                <p className="text-sm text-muted-foreground leading-relaxed">Climb ranks, watch your position rise.</p>
              </div>
              <div>
                <p className="text-base font-black text-white uppercase mb-2 tracking-wide">XP SYSTEM</p>
                <p className="text-sm text-muted-foreground leading-relaxed">Stack points through referrals and participation.</p>
              </div>
              <div>
                <p className="text-base font-black text-white uppercase mb-2 tracking-wide">MISSION LOGS</p>
                <p className="text-sm text-muted-foreground leading-relaxed">Every win timestamped - share proof, earn status.</p>
              </div>
            </div>
            
            {/* Decorative gaming elements */}
            <div className="absolute -bottom-4 -right-4 opacity-10">
              <Trophy className="w-32 h-32 text-primary" />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TransformationSection;
