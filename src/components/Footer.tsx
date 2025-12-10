import { MessageCircle, Twitter, Instagram, Youtube } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import trailLogo from "@/assets/trail-logo.png";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-border/30">
      {/* Trust Footer */}
      <div className="border-b border-border/20 py-12 px-4">
        <div className="container mx-auto max-w-6xl space-y-6">
          <div className="bg-card/50 border border-cyber/20 rounded-lg p-6">
            <h3 className="text-sm font-bold text-cyber mb-3 font-mono">LEGAL & LICENSING</h3>
            <p className="text-sm text-muted-foreground">
              TRAIL is a licensed gaming content production platform operated by <span className="text-foreground font-semibold">PARTBUY GAMING CONTENT PRODUCTION L.L.C.</span> (Dubai). All platform activities are simulation-based for education and entertainment purposes. No financial instruments required. No real-world asset trading. Pure competitive gaming.
            </p>
          </div>
          
          <div className="bg-card/50 border border-cyber/20 rounded-lg p-6">
            <h3 className="text-sm font-bold text-cyber mb-3 font-mono">SIMULATION DISCLAIMER</h3>
            <p className="text-sm text-muted-foreground">
              Platform uses economic concepts (tokenization, auctions, governance) as game mechanics for skill-building. All currencies (XP, PBT) are in-platform only and hold no monetary value outside TRAIL ecosystem.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            {/* Company */}
            <div>
              <h4 className="text-cyber font-bold mb-4 text-sm font-mono">COMPANY</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-sm text-muted-foreground hover:text-cyber transition-colors">About TRAIL</a></li>
                <li><a href="#license" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Dubai Gaming License</a></li>
                <li><a href="#press" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Press Kit</a></li>
                <li><a href="#contact" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Platform */}
            <div>
              <h4 className="text-cyber font-bold mb-4 text-sm font-mono">PLATFORM</h4>
              <ul className="space-y-2">
                <li><a href="#how-it-works" className="text-sm text-muted-foreground hover:text-cyber transition-colors">How It Works</a></li>
                <li><a href="#auctions" className="text-sm text-muted-foreground hover:text-cyber transition-colors">6 Auction Types</a></li>
                <li><a href="#clubs" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Club System</a></li>
                <li><a href="#puzzles" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Puzzle Progression</a></li>
                <li><a href="#economy" className="text-sm text-muted-foreground hover:text-cyber transition-colors">XP & PBT Economy</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-cyber font-bold mb-4 text-sm font-mono">RESOURCES</h4>
              <ul className="space-y-2">
                <li><a href="https://amin.chat" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Amin.chat (AI Guide)</a></li>
                <li><a href="/faq" className="text-sm text-muted-foreground hover:text-cyber transition-colors">FAQs</a></li>
                <li><a href="#terms" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Terms of Service</a></li>
                <li><a href="#privacy" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="text-cyber font-bold mb-4 text-sm font-mono">COMMUNITY</h4>
              <ul className="space-y-2">
                <li><a href="https://t.me/trailcommunity" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Telegram (110K+ members)</a></li>
                <li><a href="https://twitter.com/trailbypartbuy" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-cyber transition-colors">X/Twitter (@trailbypartbuy)</a></li>
                <li><a href="https://youtube.com/@trailbypartbuy" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-cyber transition-colors">YouTube (6K+ subscribers)</a></li>
                <li><a href="https://instagram.com/trailbypartbuy" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-cyber transition-colors">Instagram</a></li>
                <li><a href="https://tiktok.com/@trailbypartbuy" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-cyber transition-colors">TikTok</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-cyber font-bold mb-4 text-sm font-mono">NEWSLETTER</h4>
              <p className="text-xs text-muted-foreground mb-3">Get weekly tactical updates</p>
              <div className="flex flex-col gap-2">
                <Input 
                  type="email" 
                  placeholder="Enter email" 
                  className="bg-card border-cyber/30 text-sm"
                />
                <Button 
                  size="sm" 
                  className="bg-cyber hover:bg-cyber/90 text-primary-foreground font-bold"
                >
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Bar with Logo, Copyright, Social, Legal */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-border/20">
            {/* Logo and Copyright */}
            <div className="flex items-center gap-6">
              <img src={trailLogo} alt="TRAIL" className="h-8" />
              <p className="text-sm text-muted-foreground">
                Copyright © 2025 PartBuy. All rights reserved.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              <span className="text-sm text-foreground">Join Community</span>
              <a 
                href="https://t.me/trailcommunity" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:text-cyber transition-colors"
                aria-label="Telegram"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com/trailbypartbuy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:text-cyber transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://instagram.com/trailbypartbuy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:text-cyber transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://tiktok.com/@trailbypartbuy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:text-cyber transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a 
                href="https://youtube.com/@trailbypartbuy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:text-cyber transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              <a href="#privacy" className="text-sm text-foreground hover:text-cyber transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-sm text-foreground hover:text-cyber transition-colors">
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
