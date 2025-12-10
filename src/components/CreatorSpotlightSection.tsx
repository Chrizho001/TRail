import { useState, useMemo } from "react";
import { Youtube, Twitter, Instagram, Sparkles, Trophy } from "lucide-react";

type InfluenceType = 'creators' | 'celebrities' | 'clubWars';

interface InfluenceItem {
  id: string;
  type: InfluenceType;
  name: string;
  title?: string;
  handle?: string;
  platform?: string;
  followers?: string;
  xpReward?: string;
  badge?: string;
  thumbnail: string;
  summary: string;
  meta?: string;
  stats?: { label: string; value: string }[];
  actions?: { label: string; href: string }[];
}

const TABS: { key: InfluenceType; label: string }[] = [
  { key: "creators", label: "Creators" },
  { key: "celebrities", label: "Celebrities" },
  { key: "clubWars", label: "Club Wars" },
];

const influenceData: InfluenceItem[] = [
  // Creators
  {
    id: "creator-1",
    type: "creators",
    name: "@CryptoExplainerDaily",
    handle: "@CryptoExplainerDaily",
    platform: "YouTube",
    followers: "245K followers",
    xpReward: "+2,500 XP",
    badge: "Creator Elite",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=225&fit=crop",
    summary: "Deep dives into TRAIL's auctions and XP system.",
    stats: [
      { label: "Views", value: "89K" },
      { label: "Content", value: "Platform Review" }
    ],
    actions: [
      { label: "Watch Review", href: "#" },
      { label: "View All Content", href: "#" }
    ]
  },
  {
    id: "creator-2",
    type: "creators",
    name: "@Web3Sarah",
    handle: "@Web3Sarah",
    platform: "Twitter/X",
    followers: "127K followers",
    xpReward: "+1,800 XP",
    badge: "Content Pioneer",
    thumbnail: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=225&fit=crop",
    summary: "10-part thread breaking down Genesis qualification paths.",
    stats: [
      { label: "Impressions", value: "312K" },
      { label: "Content", value: "Thread Series" }
    ],
    actions: [
      { label: "Read Thread", href: "#" },
      { label: "Follow", href: "#" }
    ]
  },
  {
    id: "creator-3",
    type: "creators",
    name: "@NFTFlipMaster",
    handle: "@NFTFlipMaster",
    platform: "TikTok",
    followers: "89K followers",
    xpReward: "+2,100 XP",
    badge: "Tutorial Expert",
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=225&fit=crop",
    summary: "How to maximize XP during waitlist phase.",
    stats: [
      { label: "Views", value: "156K" },
      { label: "Content", value: "Tutorial Series" }
    ],
    actions: [
      { label: "Watch Tutorial", href: "#" },
      { label: "View Profile", href: "#" }
    ]
  },
  {
    id: "creator-4",
    type: "creators",
    name: "@BlockchainBae",
    handle: "@BlockchainBae",
    platform: "YouTube",
    followers: "198K followers",
    xpReward: "+3,000 XP",
    badge: "Creator Elite",
    thumbnail: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=400&h=225&fit=crop",
    summary: "Comparing TRAIL to legacy auction platforms.",
    stats: [
      { label: "Views", value: "124K" },
      { label: "Content", value: "Platform Analysis" }
    ],
    actions: [
      { label: "Watch Comparison", href: "#" },
      { label: "Subscribe", href: "#" }
    ]
  },

  // Celebrities
  {
    id: "celeb-1",
    type: "celebrities",
    name: "Alexis Vega",
    title: "Musician • Club Owner",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    summary: "Leads Club Alexis in TRAIL Club Wars. Hosts special events for members.",
    meta: "Club Owner",
    stats: [
      { label: "Club", value: "Alexis" },
      { label: "First Season", value: "2026" },
      { label: "Members", value: "1,247" }
    ],
    actions: [
      { label: "View Club Profile", href: "#" },
      { label: "See Upcoming Battles", href: "#" }
    ]
  },
  {
    id: "celeb-2",
    type: "celebrities",
    name: "Marcus Chen",
    title: "Artist • TRAIL Partner",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    summary: "Digital artist creating exclusive rewards for TRAIL Genesis members.",
    meta: "Official Partner",
    stats: [
      { label: "Role", value: "Artist Partner" },
      { label: "Since", value: "Genesis" },
      { label: "Rewards Created", value: "47" }
    ],
    actions: [
      { label: "View Portfolio", href: "#" },
      { label: "See Rewards", href: "#" }
    ]
  },
  {
    id: "celeb-3",
    type: "celebrities",
    name: "Luna Torres",
    title: "Streamer • Club Owner",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    summary: "Runs weekly TRAIL strategy sessions. Club Luna hosts tournaments.",
    meta: "Club Owner",
    stats: [
      { label: "Club", value: "Luna" },
      { label: "Tournaments", value: "12" },
      { label: "Members", value: "892" }
    ],
    actions: [
      { label: "View Club Profile", href: "#" },
      { label: "Join Stream", href: "#" }
    ]
  },
  {
    id: "celeb-4",
    type: "celebrities",
    name: "Kai Nakamura",
    title: "Producer • TRAIL Ambassador",
    thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    summary: "Music producer crafting TRAIL soundscapes and event experiences.",
    meta: "Official Partner",
    stats: [
      { label: "Role", value: "Ambassador" },
      { label: "Events", value: "8" },
      { label: "Tracks Created", value: "23" }
    ],
    actions: [
      { label: "Listen Now", href: "#" },
      { label: "Event Calendar", href: "#" }
    ]
  },

  // Club Wars
  {
    id: "war-1",
    type: "clubWars",
    name: "Club Alexis vs Club Orion",
    meta: "Celebrity Club War • Sudden Death",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
    summary: "Celebrity Club War • Sudden Death format • 25M XP pool.",
    stats: [
      { label: "Viewers", value: "130K" },
      { label: "Rounds", value: "7" },
      { label: "XP Pool", value: "25M" }
    ],
    actions: [
      { label: "Watch Highlights", href: "#" },
      { label: "How Club Wars Work", href: "#" }
    ]
  },
  {
    id: "war-2",
    type: "clubWars",
    name: "Club Luna vs Club Nexus",
    meta: "Tournament Finals • Best of 5",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop",
    summary: "Tournament Finals • Best of 5 format • 18M XP pool.",
    stats: [
      { label: "Viewers", value: "87K" },
      { label: "Rounds", value: "5" },
      { label: "XP Pool", value: "18M" }
    ],
    actions: [
      { label: "Watch Battle", href: "#" },
      { label: "View Rankings", href: "#" }
    ]
  },
  {
    id: "war-3",
    type: "clubWars",
    name: "Club Phoenix vs Club Titan",
    meta: "Regional Championship • Elimination",
    thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop",
    summary: "Regional Championship • Elimination format • 12M XP pool.",
    stats: [
      { label: "Viewers", value: "64K" },
      { label: "Rounds", value: "3" },
      { label: "XP Pool", value: "12M" }
    ],
    actions: [
      { label: "Rewatch Match", href: "#" },
      { label: "Team Stats", href: "#" }
    ]
  },
  {
    id: "war-4",
    type: "clubWars",
    name: "Club Vortex vs Club Eclipse",
    meta: "Weekly Clash • Speed Round",
    thumbnail: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&h=400&fit=crop",
    summary: "Weekly Clash • Speed Round format • 8M XP pool.",
    stats: [
      { label: "Viewers", value: "45K" },
      { label: "Rounds", value: "2" },
      { label: "XP Pool", value: "8M" }
    ],
    actions: [
      { label: "Watch Now", href: "#" },
      { label: "Join Next Clash", href: "#" }
    ]
  }
];

const CreatorSpotlightSection = () => {
  const [activeTab, setActiveTab] = useState<InfluenceType>("creators");
  const filtered = useMemo(
    () => influenceData.filter(i => i.type === activeTab),
    [activeTab]
  );
  const [selectedId, setSelectedId] = useState<string | null>(filtered[0]?.id ?? null);
  const selected = filtered.find(i => i.id === selectedId) ?? filtered[0];

  const handleTabChange = (newTab: InfluenceType) => {
    setActiveTab(newTab);
    const newFiltered = influenceData.filter(i => i.type === newTab);
    setSelectedId(newFiltered[0]?.id ?? null);
  };

  return (
    <section className="py-20 bg-transmission">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Influence on <span className="text-cyber">TRAIL</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The creators, partners, and clubs shaping the simulation.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab.key
                  ? "bg-cyber text-background shadow-[0_0_20px_rgba(182,255,43,0.6)]"
                  : "border border-cyber/30 text-foreground hover:border-cyber/70 hover:shadow-[0_0_15px_rgba(182,255,43,0.2)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-[3fr_2fr] gap-8">
          {/* Grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {filtered.map(item => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`group text-left rounded-2xl bg-card/80 border transition-all duration-300 overflow-hidden ${
                  selected?.id === item.id
                    ? "border-cyber shadow-[0_0_25px_rgba(182,255,43,0.35)]"
                    : "border-cyber/15 hover:border-cyber/70 hover:shadow-[0_0_15px_rgba(182,255,43,0.2)]"
                }`}
              >
                <div className="aspect-video overflow-hidden bg-transmission">
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <p className="text-xs text-cyber/80 uppercase tracking-wide font-mono">
                    {item.type === "creators" ? "Creator" :
                     item.type === "celebrities" ? "Celebrity Partner" :
                     "Club War"}
                  </p>
                  <h3 className="font-bold text-foreground truncate">
                    {item.name}
                  </h3>
                  {item.handle && (
                    <p className="text-xs text-muted-foreground truncate">
                      {item.handle} • {item.platform}
                    </p>
                  )}
                  {item.meta && item.type !== "creators" && (
                    <p className="text-xs text-muted-foreground truncate">
                      {item.meta}
                    </p>
                  )}
                  {item.xpReward && (
                    <span className="inline-flex mt-2 text-xs px-3 py-1 rounded-full bg-cyber/10 text-cyber border border-cyber/30 font-mono">
                      {item.xpReward}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Spotlight */}
          <aside className="rounded-3xl bg-card/80 border border-cyber/25 p-6 lg:p-8 shadow-[0_0_30px_rgba(182,255,43,0.12)] lg:sticky lg:top-8 h-fit">
            {selected ? (
              <>
                <div className="aspect-video rounded-2xl overflow-hidden mb-5 bg-transmission">
                  <img
                    src={selected.thumbnail}
                    alt={selected.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs uppercase tracking-[0.15em] text-cyber mb-2 font-mono">
                  {selected.type === "creators"
                    ? "Creator Spotlight"
                    : selected.type === "celebrities"
                    ? "Celebrity Spotlight"
                    : "Club Wars Spotlight"}
                </p>
                <h3 className="text-2xl font-bold text-foreground mb-1">
                  {selected.name}
                </h3>
                {selected.title && (
                  <p className="text-sm text-muted-foreground mb-3">{selected.title}</p>
                )}
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  {selected.summary}
                </p>

                {/* Stats chips */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {selected.followers && (
                    <span className="chip">
                      {selected.followers}
                    </span>
                  )}
                  {selected.badge && (
                    <span className="chip">
                      {selected.badge}
                    </span>
                  )}
                  {selected.xpReward && (
                    <span className="chip">
                      {selected.xpReward}
                    </span>
                  )}
                  {selected.stats?.map(stat => (
                    <span key={stat.label} className="chip">
                      {stat.label}: {stat.value}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  {selected.actions?.map(action => (
                    <a
                      key={action.label}
                      href={action.href}
                      className="px-5 py-2.5 rounded-full text-sm bg-cyber text-background font-semibold hover:bg-cyber/90 transition-all duration-300 hover:shadow-[0_0_20px_rgba(182,255,43,0.5)]"
                    >
                      {action.label}
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <div className="h-[400px] flex flex-col items-center justify-center text-center text-muted-foreground">
                <Sparkles className="w-12 h-12 mb-4 text-cyber/50" />
                <p className="text-sm">
                  Select a card from the grid to see<br />
                  how they're shaping TRAIL.
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>

      <style>{`
        .chip {
          display: inline-flex;
          align-items: center;
          padding: 0.375rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          background-color: hsl(var(--transmission));
          border: 1px solid hsl(var(--cyber) / 0.3);
          color: hsl(var(--cyber));
          font-family: ui-monospace, monospace;
        }
      `}</style>
    </section>
  );
};

export default CreatorSpotlightSection;
