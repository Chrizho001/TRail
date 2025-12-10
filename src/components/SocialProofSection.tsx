import { ArrowUpRight, Crown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import puzzleFragment from "@/assets/puzzle-fragment.jpg";
import avatarTechfleksg from "@/assets/avatar-techfleksg.png";
import avatarDesignhaven from "@/assets/avatar-designhaven.png";
import avatarCreativenest from "@/assets/avatar-creativenest.png";
import avatarInnovatehub from "@/assets/avatar-innovatehub.png";
import avatarFuturetech from "@/assets/avatar-futuretech.png";

const testimonials = [
  {
    user: "@TECHFLEKSG",
    avatar: avatarTechfleksg,
    quote: "Started my TRAIL run for content angles. Day one: claimed first puzzle fragment, documented the unlock sequence. Result: 23K views on TikTok, 400+ signups through my referral code. Early positioning = content gold."
  },
  {
    user: "@DESIGNHAVEN",
    avatar: avatarDesignhaven,
    quote: "First auction alert came 6 hours early. Set my timer, won Asset Delta at 40% below expected. The edge is real — if you're not in the channel, you're competing blind."
  },
  {
    user: "@CREATIVENEST",
    avatar: avatarCreativenest,
    quote: "Stacked 45K XP during waitlist just from referrals. When beta drops, I'm starting Gold tier. Time advantage = permanent positioning."
  },
  {
    user: "@INNOVATEHUB",
    avatar: avatarInnovatehub,
    quote: "Badge collection started day one. Genesis pathway complete. Three puzzle cities cleared. This isn't grinding — it's early territory claiming."
  },
  {
    user: "@FUTURETECH",
    avatar: avatarFuturetech,
    quote: "Club Wars preview access changed everything. Saw the meta before public release. Built my strategy while others were still reading announcements."
  },
];

const SocialProofSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPos = 0;
    const speed = 0.5;

    const animate = () => {
      if (!isPaused && scrollContainer) {
        scrollPos += speed;
        if (scrollPos >= scrollContainer.scrollWidth / 2) {
          scrollPos = 0;
        }
        scrollContainer.scrollLeft = scrollPos;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  const leaderboardData = [
    { rank: "01", user: "@TECHFLEKSG", xp: "200,000", pbt: "10M", badges: 7 },
    { rank: "02", user: "@DESIGNHAVEN", xp: "150,000", pbt: "15M", badges: 5 },
    { rank: "03", user: "@CREATIVENEST", xp: "300,000", pbt: "20M", badges: 12 },
    { rank: "04", user: "@INNOVATEHUB", xp: "250,000", pbt: "8M", badges: 8 },
    { rank: "05", user: "@FUTURETECH", xp: "180,000", pbt: "5M", badges: 6 },
    { rank: "06", user: "@NEXTGENDESIGN", xp: "320,000", pbt: "12M", badges: 10 },
    { rank: "07", user: "@SMARTSOLUTIONS", xp: "290,000", pbt: "18M", badges: 15 },
  ];

  return (
    <section className="py-16 md:py-24 px-4 bg-background relative overflow-hidden">
      {/* Decorative corner arrows */}
      <div className="absolute top-8 right-8 text-primary opacity-80">
        <ArrowUpRight className="w-12 h-12 md:w-16 md:h-16" strokeWidth={3} />
      </div>
      
      <div className="container mx-auto max-w-5xl relative">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Live from the arena: <span className="text-primary">Early</span>
            <br />
            <span className="text-primary">positioning wins</span>
          </h2>
        </div>

        {/* Testimonial Cards - Auto-sliding Carousel */}
        <div className="border border-foreground/20 rounded-lg p-4 md:p-6 mb-6 overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-6 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Duplicate testimonials for seamless loop */}
            {[...testimonials, ...testimonials].map((testimonial, idx) => (
              <div
                key={idx}
                className="border border-foreground/30 rounded-lg p-4 md:p-5 flex-shrink-0 w-[320px] md:w-[400px]"
              >
                <div className="flex items-center gap-2 mb-3">
                  <ArrowUpRight className="w-4 h-4 text-primary" />
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.user} 
                    className="w-7 h-7 rounded-full object-cover border border-primary/50"
                  />
                  <span className="font-mono text-sm text-foreground font-bold tracking-wider">
                    {testimonial.user}
                  </span>
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed font-mono">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Badge Claim Transmission Card */}
        <div className="border border-foreground/20 rounded-lg p-4 md:p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start">
            {/* Badge Image */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-muted border border-foreground/30 flex-shrink-0">
              <img 
                src={puzzleFragment} 
                alt="Badge claim" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 w-full">
              <h3 className="font-mono text-primary font-bold text-sm md:text-base tracking-wider uppercase mb-2">
                BADGE CLAIM TRANSMISSION
              </h3>
              <p className="text-foreground/70 text-sm font-mono mb-4">
                Genesis pathway unlocked — visual proof shareable across all platforms. Status you can flex.
              </p>
              
              {/* Duration Bar */}
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-foreground/60 uppercase">Duration:</span>
                  <span className="font-mono text-xs text-primary">0:30</span>
                </div>
                <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '60%' }} />
                </div>
              </div>
              
              {/* Links */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-mono">
                <span className="text-primary underline cursor-pointer hover:text-primary/80">
                  WANT YOUR CLIP SPOTLIGHTED?
                </span>
                <span className="text-foreground/50">
                  TAG US @TRAILBYPARTBUY WITH PROOF
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Auction Win Logs Card */}
        <div className="relative mb-6">
          {/* Decorative arrow */}
          <div className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 text-primary opacity-80 hidden md:block">
            <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
              <path d="M0 0 L30 40 L0 80 L0 60 L15 40 L0 20 Z" fill="currentColor" />
            </svg>
          </div>
          
          <div className="border border-foreground/20 rounded-lg p-4 md:p-6 md:ml-8">
            <div className="flex items-center gap-3 mb-4">
              <Crown className="w-6 h-6 text-yellow-500" />
              <h3 className="font-mono text-primary font-bold text-base md:text-lg tracking-wider uppercase">
                AUCTION WIN LOGS
              </h3>
              <ArrowUpRight className="w-4 h-4 text-primary ml-auto" />
            </div>
            
            <div className="space-y-2 font-mono text-sm">
              <div className="flex">
                <span className="text-foreground/60 w-28 flex-shrink-0">USER:</span>
                <span className="text-primary">@RASHED_AE</span>
              </div>
              <div className="flex">
                <span className="text-foreground/60 w-28 flex-shrink-0">ACTION:</span>
                <span className="text-foreground">DUTCH AUCTION #7 — ASSET GAMMA</span>
              </div>
              <div className="flex">
                <span className="text-foreground/60 w-28 flex-shrink-0">RESULT:</span>
                <span className="text-primary">WINNING BID 38,500,000 PBT</span>
              </div>
              <div className="flex">
                <span className="text-foreground/60 w-28 flex-shrink-0">TIME TO WIN:</span>
                <span className="text-foreground">14:03:47 GST</span>
              </div>
              <div className="flex">
                <span className="text-foreground/60 w-28 flex-shrink-0">ADVANTAGE:</span>
                <span className="text-foreground">CHANNEL ALERT RECEIVED 06:00 UTC (8H EARLY)</span>
              </div>
              <div className="flex">
                <span className="text-foreground/60 w-28 flex-shrink-0">BADGE EARNED:</span>
                <span className="text-foreground">AUCTION DOMINATOR (PLATINUM)</span>
              </div>
              <div className="flex">
                <span className="text-foreground/60 w-28 flex-shrink-0">RANK JUMP:</span>
                <span className="text-primary">#412 → #127</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Standings Table */}
        <div className="border border-foreground/20 rounded-lg overflow-hidden">
          {/* Header */}
          <div className="p-4 md:p-6 border-b border-foreground/10">
            <h3 className="font-mono text-foreground font-bold text-base md:text-lg tracking-wider uppercase mb-2">
              GLOBAL STANDINGS
            </h3>
            <p className="text-foreground/60 text-sm font-mono">
              Rank +18 after Auction #3 — transmission timing made the difference. 2-hour advantage = positioning secured.
            </p>
          </div>
          
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-primary/30">
                  <th className="text-left py-3 px-4 md:px-6 font-mono text-xs text-foreground/60 uppercase">
                    <div className="flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" />
                      RANK
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 md:px-6 font-mono text-xs text-foreground/60 uppercase">USER</th>
                  <th className="text-left py-3 px-4 md:px-6 font-mono text-xs text-foreground/60 uppercase">XP</th>
                  <th className="text-left py-3 px-4 md:px-6 font-mono text-xs text-foreground/60 uppercase">PBT</th>
                  <th className="text-right py-3 px-4 md:px-6 font-mono text-xs text-foreground/60 uppercase">BADGES</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.map((row, idx) => (
                  <tr 
                    key={idx} 
                    className="border-b border-foreground/10 hover:bg-primary/5 transition-colors"
                  >
                    <td className="py-3 px-4 md:px-6">
                      <div className="flex items-center gap-1 font-mono text-sm">
                        <ArrowUpRight className="w-3 h-3 text-primary" />
                        <span className="text-foreground">{row.rank}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 md:px-6 font-mono text-sm text-foreground">{row.user}</td>
                    <td className="py-3 px-4 md:px-6 font-mono text-sm text-foreground">{row.xp}</td>
                    <td className="py-3 px-4 md:px-6 font-mono text-sm text-foreground">{row.pbt}</td>
                    <td className="py-3 px-4 md:px-6 font-mono text-sm text-foreground text-right">{row.badges}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Footer */}
          <div className="p-4 md:p-6 border-t border-foreground/10 flex items-center justify-between">
            <p className="text-foreground/50 text-xs font-mono italic">
              Stats shown: XP gains, auction wins, puzzle completions
            </p>
            <ArrowUpRight className="w-4 h-4 text-primary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
