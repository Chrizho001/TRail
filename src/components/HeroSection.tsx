import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import trailLogo from "@/assets/trail-logo.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background px-4">
      <div className="container mx-auto max-w-[1400px] relative">
        {/* Small CTA Button - Right Side */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2">
          <Button 
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono uppercase tracking-wider text-xs px-6 py-3 transition-all hover:shadow-[var(--glow-cyber)] hover:scale-105"
          >
            Begin your run →
          </Button>
        </div>
        {/* Center - Headline + 3D Cards */}
        <div className="flex flex-col items-center justify-center">
          {/* MASSIVE Headline - Responsive */}
          <h1 className="text-[80px] sm:text-[100px] md:text-[120px] lg:text-[160px] leading-[0.9] font-black text-center mb-0 animate-headline" style={{ fontFamily: 'monospace', letterSpacing: '-0.03em' }}>
            <div className="text-foreground">NEW ERA OF</div>
            <div className="text-primary">OWNERSHIP.</div>
          </h1>

          {/* 3D Card Stack - Responsive sizes */}
          <div className="relative w-[280px] sm:w-[350px] md:w-[400px] lg:w-[450px] h-[300px] sm:h-[320px] md:h-[340px] lg:h-[350px] -mt-12 sm:-mt-16 md:-mt-18 lg:-mt-20 mb-12">
            {/* Back card - primary color - Club Wars */}
            <div 
              className="absolute w-[280px] sm:w-[350px] md:w-[400px] lg:w-[450px] h-[180px] sm:h-[220px] md:h-[250px] lg:h-[280px] rounded-2xl sm:rounded-3xl shadow-2xl bg-primary animate-card-3 transition-all duration-300 hover:shadow-[var(--theme-glow)] hover:-translate-y-2 cursor-pointer"
              style={{ 
                transform: 'rotate(12deg) translateY(100px) translateX(-15px)',
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="absolute top-4 sm:top-6 md:top-8 left-4 sm:left-6 md:left-8 text-primary-foreground/60 text-xs sm:text-sm font-mono uppercase tracking-wider">Club Wars</div>
              <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8">
                <img src={trailLogo} alt="TRAIL" className="h-4 sm:h-5 opacity-40 brightness-0" />
              </div>
            </div>

            {/* Middle card - dark gray - Puzzles */}
            <div 
              className="absolute w-[280px] sm:w-[350px] md:w-[400px] lg:w-[450px] h-[180px] sm:h-[220px] md:h-[250px] lg:h-[280px] rounded-2xl sm:rounded-3xl shadow-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 animate-card-2 transition-all duration-300 hover:shadow-[0_25px_50px_-12px_rgba(255,255,255,0.2)] hover:-translate-y-2 cursor-pointer"
              style={{ 
                transform: 'rotate(6deg) translateY(60px) translateX(-8px)',
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="absolute top-4 sm:top-6 md:top-8 left-4 sm:left-6 md:left-8">
                <div className="flex gap-1.5 sm:gap-2">
                  <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-white/40"></div>
                  <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-white/40"></div>
                  <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-white/40"></div>
                </div>
              </div>
              <div className="absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 text-white/60 text-xs sm:text-sm font-mono uppercase tracking-wider">Puzzles</div>
              <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8">
                <img src={trailLogo} alt="TRAIL" className="h-4 sm:h-5 opacity-30" />
              </div>
            </div>

            {/* Front card - dark with primary accent - Auctions */}
            <div 
              className="absolute w-[280px] sm:w-[350px] md:w-[400px] lg:w-[450px] h-[180px] sm:h-[220px] md:h-[250px] lg:h-[280px] rounded-2xl sm:rounded-3xl shadow-2xl bg-gradient-to-br from-zinc-900 to-black overflow-hidden animate-card-1 transition-all duration-300 hover:shadow-[var(--theme-glow)] hover:-translate-y-2 cursor-pointer"
              style={{ 
                transform: 'rotate(-3deg) translateY(20px)',
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="absolute top-4 sm:top-6 md:top-8 left-4 sm:left-6 md:left-8">
                <div className="flex gap-1.5 sm:gap-2">
                  <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-primary"></div>
                  <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-primary/60"></div>
                  <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-primary/30"></div>
                </div>
              </div>
              
              <div className="absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 text-white/70 text-xs sm:text-sm font-mono uppercase tracking-wider">Auctions</div>
              
              {/* Primary accent rectangle */}
              <div className="absolute top-12 sm:top-16 md:top-20 left-4 sm:left-6 md:left-8 w-20 sm:w-24 md:w-28 h-14 sm:h-16 md:h-20 bg-primary rounded-lg"></div>
              
              <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8">
                <img src={trailLogo} alt="TRAIL" className="h-4 sm:h-5 opacity-40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
