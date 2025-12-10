import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Target, Zap, Building2, Globe, Sparkles } from "lucide-react";
import trailLogo from "@/assets/trail-logo.png";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<'green' | 'cyan'>('green');

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('trail-theme') as 'green' | 'cyan' || 'green';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'green' ? 'cyan' : 'green';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('trail-theme', newTheme);
    
    // Dispatch custom event for same-tab theme changes
    window.dispatchEvent(new CustomEvent('themeChange', { detail: { theme: newTheme } }));
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/how-it-works", label: "How It Works" },
    { to: "/pricing", label: "Pricing" },
  ];

  const personas = [
    { label: "For Players", to: "/players", icon: Target, description: "Compete & climb the leaderboard" },
    { label: "For Creators", to: "/creators", icon: Zap, description: "Launch Wars & earn revenue" },
    { label: "For Enterprise", to: "/enterprise", icon: Building2, description: "Sponsor & train your team" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-cyber/20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={trailLogo} alt="TRAIL" className="h-6" />
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm text-foreground hover:text-primary transition-colors font-mono"
              >
                {link.label}
              </Link>
            ))}

            {/* Persona Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-foreground hover:text-primary transition-colors font-mono focus:outline-none">
                Personas
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-primary/30 z-50">
                {personas.map((persona) => (
                  <DropdownMenuItem key={persona.label} asChild>
                    <Link 
                      to={persona.to}
                      className="flex items-start gap-3 cursor-pointer"
                    >
                      <persona.icon className="h-4 w-4 mt-0.5 text-primary" />
                      <div>
                        <div className="font-medium text-foreground">{persona.label}</div>
                        <div className="text-xs text-muted-foreground">{persona.description}</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              className="text-foreground hover:text-primary transition-colors h-8 w-8"
              title={`Switch to ${theme === 'green' ? 'Cyan' : 'Green'} Mode`}
            >
              {theme === 'green' ? (
                <Globe className="h-4 w-4" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
            </Button>
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-2 border-foreground/20 text-foreground hover:bg-foreground/10 font-mono"
              onClick={() => window.open('https://amin.chat', '_blank')}
            >
              Talk to Amin
            </Button>
            <Button
              size="sm"
              className="bg-primary text-black hover:bg-primary/90 font-mono"
              onClick={() => window.location.href = '/enterprise'}
            >
              Book a Pilot
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-cyber">
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] bg-card border-cyber/30">
              <div className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="text-base text-card-foreground hover:text-cyber transition-colors font-mono"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                
                {/* Mobile Personas */}
                <div className="border-t border-cyber/30 pt-6">
                  <div className="text-xs font-mono text-card-foreground/60 mb-3">PERSONAS</div>
                  {personas.map((persona) => (
                    <Link
                      key={persona.label}
                      to={persona.to}
                      className="flex items-start gap-3 py-2 hover:text-cyber transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <persona.icon className="h-4 w-4 mt-0.5 text-cyber" />
                      <div>
                        <div className="text-sm font-medium text-card-foreground">{persona.label}</div>
                        <div className="text-xs text-card-foreground/60">{persona.description}</div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Mobile Theme Toggle */}
                <div className="border-t border-cyber/30 pt-6">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={toggleTheme}
                    className="border-primary/30 text-card-foreground hover:bg-primary/10 font-mono w-full"
                  >
                    {theme === 'green' ? (
                      <>
                        <Globe className="mr-2 h-4 w-4" />
                        Switch to Cyan Mode
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Switch to Green Mode
                      </>
                    )}
                  </Button>
                </div>

                {/* Mobile CTAs */}
                <div className="flex flex-col gap-3 border-t border-cyber/30 pt-6">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-cyber/30 text-card-foreground hover:bg-cyber/10 font-mono w-full"
                    onClick={() => {
                      setIsOpen(false);
                      window.open('https://amin.chat', '_blank');
                    }}
                  >
                    Talk to Amin
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-cyber text-cyber hover:bg-cyber/10 font-mono w-full"
                    onClick={() => {
                      setIsOpen(false);
                      window.location.href = '/enterprise';
                    }}
                  >
                    Book a Pilot
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
