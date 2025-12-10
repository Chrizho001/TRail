import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto max-w-6xl px-4 py-24">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-cyber">
            How TRAIL Works
          </h1>
          <p className="text-xl text-card-foreground/80 max-w-2xl mx-auto">
            3-step flow, sample alerts, AminBot primer, auction/puzzle mechanics
          </p>
          <div className="mt-12 text-card-foreground/60">
            [Content coming soon: 3-step flow visualization, timestamped alert screenshots, mechanics breakdown]
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorks;
