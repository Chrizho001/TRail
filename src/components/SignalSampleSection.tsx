import { Button } from "@/components/ui/button";
import { Calendar, Clock, MessageCircle, Repeat2, Heart, Bookmark, Share } from "lucide-react";

const SignalSampleSection = () => {
  const samples = [
    {
      hashtags: "#auction #beta",
      timestamp: "17 : 17 GST",
      countdown: "24 : 00 : 00",
      author: "TRAIL by PartBuy",
      handle: "@trailbypartbuy",
      verified: true,
      message: "AUCTION PREVIEW Asset Alpha opens 02:14 UTC (Mar. 2026) Type: Dutch Auction Starting price: 50,000 PBT Duration: 15 minutes",
      messageHashtags: "#Trailbypartbuy #TrailAuction #Auctions",
      postTime: "12:00 PM",
      postDate: "Oct 14, 2023",
      views: "200.1K Views",
      metrics: { comments: "991", retweets: "1,581", likes: "9,867", bookmarks: "90" },
      interpretation: "Act fast — Dutch auctions start high and drop. Recommended move: recon asset value, set bid timer for 02:14 UTC.",
      imageUrl: null
    },
    {
      hashtags: "#Puzzle #Xp",
      timestamp: "17 : 17 GST",
      countdown: "24 : 00 : 00",
      author: "TRAIL by PartBuy",
      handle: "@trailbypartbuy",
      verified: true,
      message: "FRAGMENT DROP Puzzle Fragment #1 — Burj Khalifa Available to: Waitlist subscribers Advantage: Early recon for landmark completion",
      messageHashtags: "#Trailbypartbuy #TrailPuzzles #Burj",
      postTime: "12:00 PM",
      postDate: "Oct 14, 2023",
      views: "200.1K Views",
      metrics: { comments: "991", retweets: "1,581", likes: "5,657", bookmarks: "55" },
      interpretation: "Fragment drops to waitlist subscribers first. Complete puzzles before public launch = positioning advantage.",
      imageUrl: null
    },
    {
      hashtags: "#GENESIS #Founders",
      timestamp: "17 : 17 GST",
      countdown: "24 : 00 : 00",
      author: "TRAIL by PartBuy",
      handle: "@trailbypartbuy",
      verified: true,
      message: "FOUNDER TRANSMISSION @FortuneStack: Genesis Club requirements released Entry criteria: Platinum tier + 100K XP + 5M PBT + invitation Channel subscribers get first notice on qualification paths",
      messageHashtags: "#Trailbypartbuy #TrailPuzzles #Puzzles",
      postTime: "12:00 PM",
      postDate: "Oct 14, 2023",
      views: "200.1K Views",
      metrics: { comments: "991", retweets: "1,281", likes: "9,857", bookmarks: "95" },
      interpretation: "Founder drops contain qualification intel before official announcements. Position early or compete with the herd.",
      imageUrl: null
    }
  ];

  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
            <span className="text-white">THIS IS WHAT </span>
            <span className="text-primary">MEMBERS SEE</span>
            <br />
            <span className="text-white">BEFORE PUBLIC CHATTER</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {samples.map((sample, index) => (
            <div
              key={index}
              className="hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)] transition-all border border-primary/60 rounded-lg bg-card"
              style={{
                width: '298.437px',
                minHeight: '560.952px',
                overflow: 'visible',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Header - hashtags and time */}
              <div 
                className="flex items-center justify-between px-3 py-2.5 border-b"
                style={{ 
                  borderColor: 'hsl(var(--primary) / 0.2)'
                }}
              >
                <div
                  className="px-2 py-1 border border-primary rounded"
                  style={{
                    background: 'transparent'
                  }}
                >
                  <span className="text-[10px] font-mono text-primary">
                    {sample.hashtags}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" style={{ color: '#999' }} />
                  <span className="text-[10px] font-mono" style={{ color: '#999' }}>
                    {sample.timestamp}
                  </span>
                </div>
              </div>

              {/* Countdown */}
              <div className="px-3 py-2">
                <span className="text-xs font-mono font-semibold text-primary">
                  T - minus {sample.countdown}
                </span>
              </div>

              {/* Bright Primary Color Post Section (Theme-aware) */}
              <div 
                className="px-3 py-2.5 mx-2.5 my-2 rounded-md bg-primary"
                style={{ 
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div className="flex gap-2 items-start">
                  {/* Profile Circle */}
                  <div
                    className="rounded-full flex items-center justify-center flex-shrink-0 bg-black"
                    style={{
                      width: '20px',
                      height: '20px',
                      border: 'none'
                    }}
                  >
                    <span className="text-[8px] font-bold text-primary">T</span>
                  </div>

                  {/* Post Content */}
                  <div className="flex-1 min-w-0">
                    {/* Name and Follow Button */}
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <p className="text-xs font-bold leading-tight" style={{ color: '#000' }}>
                            {sample.author}
                          </p>
                          {sample.verified && (
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                              <path d="M7 0L8.5 5.5L14 7L8.5 8.5L7 14L5.5 8.5L0 7L5.5 5.5L7 0Z" fill="#000"/>
                            </svg>
                          )}
                        </div>
                        <p className="text-[10px]" style={{ color: '#333' }}>
                          {sample.handle}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        className="h-7 px-4 text-[11px] font-bold rounded-full shrink-0 bg-black text-white hover:bg-black/90"
                        style={{ 
                          border: 'none'
                        }}
                      >
                        Follow
                      </Button>
                    </div>

                    {/* Message with blue dot */}
                    <div className="mb-2">
                      <p className="text-xs leading-relaxed" style={{ color: '#000' }}>
                        <span style={{ color: '#0066FF', fontSize: '16px', lineHeight: '0' }}>●</span> {sample.message}
                      </p>
                      <p className="text-[11px] mt-1" style={{ color: '#0066FF' }}>
                        {sample.messageHashtags}
                      </p>
                    </div>

                    {/* Image Placeholder */}
                    <div
                      className="w-full rounded-lg mb-2"
                      style={{
                        height: '145px',
                        background: '#E8E8E8',
                        border: 'none'
                      }}
                    />

                    {/* Timestamp and Views */}
                    <p className="text-[10px] mb-2" style={{ color: '#333' }}>
                      {sample.postTime} • {sample.postDate} • {sample.views}
                    </p>

                    {/* Engagement Metrics */}
                    <div className="flex items-center justify-between text-[11px]" style={{ color: '#333' }}>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" style={{ color: '#333' }} />
                        {sample.metrics.comments}
                      </span>
                      <span className="flex items-center gap-1">
                        <Repeat2 className="w-4 h-4" style={{ color: '#333' }} />
                        {sample.metrics.retweets}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" style={{ color: '#333' }} />
                        {sample.metrics.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bookmark className="w-4 h-4" style={{ color: '#333' }} />
                        {sample.metrics.bookmarks}
                      </span>
                      <Share className="w-4 h-4" style={{ color: '#333' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Interpretation Section */}
              <div 
                className="px-3 py-3 border-t"
                style={{ 
                  background: '#0B0B0B',
                  borderColor: 'hsl(var(--primary) / 0.2)'
                }}
              >
                <p className="text-[9px] font-mono uppercase mb-1.5" style={{ color: '#666' }}>
                  TACTICAL_INTERPRETATION:
                </p>
                <p className="text-[11px] leading-snug text-primary">
                  {sample.interpretation}
                </p>
              </div>

              {/* CTA Button */}
              <div className="px-3 py-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full h-9 text-xs font-bold rounded border-primary text-primary bg-transparent hover:bg-primary hover:text-black"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Add to Calendar
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 bg-primary/10 border border-primary/30 rounded-lg p-6">
          <p className="text-muted-foreground italic">
            This is what members see before public chatter
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignalSampleSection;
