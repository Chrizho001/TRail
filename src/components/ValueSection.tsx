import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import { useState, useEffect } from "react";
import valueHeroGreen from "@/assets/value-hero-green.png";
import valueHeroCyan from "@/assets/value-hero-cyan.png";

const ValueSection = () => {
  const [currentTheme, setCurrentTheme] = useState<'green' | 'cyan'>('green');

  useEffect(() => {
    // Get initial theme from localStorage
    const savedTheme = localStorage.getItem('trail-theme') as 'green' | 'cyan' | null;
    if (savedTheme) {
      setCurrentTheme(savedTheme);
    }

    // Listen for theme changes
    const handleStorageChange = () => {
      const theme = localStorage.getItem('trail-theme') as 'green' | 'cyan' | null;
      if (theme) {
        setCurrentTheme(theme);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom theme change events (for same-tab updates)
    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ theme: 'green' | 'cyan' }>;
      setCurrentTheme(customEvent.detail.theme);
    };
    
    window.addEventListener('themeChange', handleThemeChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('themeChange', handleThemeChange);
    };
  }, []);

  const features = [
    {
      number: "01",
      title: "AUCTION PREVIEW",
      description: "Know what's coming before the crowd. Get early alerts on auctions so you can position and compete first.",
      previewType: "auction",
      previewData: {
        status: "LIVE AUCTION",
        time: "02:14 UTC",
        item: "Genesis Badge #1337",
        price: "CURRENT: 2.4 ETH",
        action: "BID"
      }
    },
    {
      number: "02",
      title: "PUZZLE FRAGMENTS",
      description: "Puzzle fragments reveal the map. Get notified when they drop and solve them before others find them.",
      previewType: "fragment",
      previewData: {
        status: "NEW FRAGMENT",
        time: "DETECTED",
        code: "■■■▓ CIPHER_03.DAT ▓■■■",
        location: "Fragment location: Sector 7G"
      }
    },
    {
      number: "03",
      title: "FOUNDER SIGNALS",
      description: "Direct access to founder announcements. No middlemen. Get notified the second new drops go live.",
      previewType: "signal",
      previewData: {
        status: "● VERIFIED",
        time: "8 MIN AGO",
        handle: "@founder_0x42",
        message: "New collection drop in 2 hours. Genesis holders get 30min early access."
      }
    },
    {
      number: "04",
      title: "WIN TRACKING",
      description: "Monitor your success rate and optimize your strategy",
      previewType: "stats",
      previewData: {
        status: "YOUR STATS",
        time: "UPDATED",
        wins: "12 Wins",
        rate: "Success Rate: 73%"
      }
    }
  ];

  return (
    <section className="relative min-h-screen bg-black py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        
        {/* Main Headline */}
        <div className="mb-8">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
            <span className="text-white">ENTER THE </span>
            <span className="text-primary">SIMULATION</span>
            <span className="text-white"> BEFORE THE REST</span>
          </h2>
        </div>

        {/* Hero Image */}
        <div className="mb-8 rounded-2xl overflow-hidden">
          <img 
            src={currentTheme === 'green' ? valueHeroGreen : valueHeroCyan} 
            alt="Gaming setup simulation" 
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 01 - AUCTION PREVIEW */}
          <div className="bg-primary rounded-2xl p-8 text-black">
            <div className="text-7xl font-black mb-4">01</div>
            <h3 className="text-2xl font-black uppercase mb-6">AUCTION PREVIEW</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-black text-primary text-xs font-bold rounded-full">Live Auction</span>
                <div className="flex items-center gap-1 text-xs">
                  <Clock className="w-3 h-3" />
                  <span>17 : 17 GST</span>
                </div>
              </div>
              <div className="text-xs font-semibold">Reward : Burj Khalifa Unit #115</div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">Current Bid : 220M PBT</span>
                <Button size="sm" className="bg-black text-primary hover:bg-black/90 h-7 px-4 text-xs font-bold">
                  Bid
                </Button>
              </div>
            </div>
          </div>

          {/* Card 02 - PUZZLE FRAGMENTS */}
          <div className="bg-background border-2 border-primary rounded-2xl p-8">
            <div className="text-7xl font-black mb-4 text-primary">02</div>
            <h3 className="text-2xl font-black uppercase mb-6 text-primary">PUZZLE FRAGMENTS</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-primary text-black text-xs font-bold rounded">New Fragment</span>
                <span className="text-xs font-semibold text-foreground">Detected</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-lg font-black text-primary">
                <span>»</span>
                <span>»</span>
                <span>»</span>
                <span className="text-foreground">Paris #21/30</span>
                <span className="rotate-180">»</span>
                <span className="rotate-180">»</span>
              </div>
            </div>
          </div>

          {/* Card 03 - FOUNDER SIGNALS */}
          <div className="bg-black border-2 border-primary rounded-2xl p-8">
            <div className="text-7xl font-black mb-4 text-primary">03</div>
            <h3 className="text-2xl font-black uppercase mb-6 text-primary">FOUNDER SIGNALS</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-primary text-black text-xs font-bold rounded">Verified</span>
                <span className="text-xs text-foreground">8 mins ago</span>
              </div>
              <div className="px-4 py-2 bg-primary text-black text-xs font-semibold rounded">
                New collectible drops in 48 hours
              </div>
            </div>
          </div>

          {/* Card 04 - WIN TRACKING */}
          <div className="bg-primary rounded-2xl p-8 text-black">
            <div className="text-7xl font-black mb-4">04</div>
            <h3 className="text-2xl font-black uppercase mb-6">WIN TRACKING</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">Total Stats</span>
                <span className="text-xs">Updated</span>
              </div>
              <div className="text-xs space-y-1">
                <div>Auctions • 1289 • • Success Rate • 87%</div>
                <div>Puzzles • 1289 • • Success Rate • 77%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueSection;
