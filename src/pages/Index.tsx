import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ValueSection from "@/components/ValueSection";
import SignalSampleSection from "@/components/SignalSampleSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TransformationSection from "@/components/TransformationSection";
import SocialProofSection from "@/components/SocialProofSection";
import CreatorSpotlightSection from "@/components/CreatorSpotlightSection";
import RoadmapSection from "@/components/RoadmapSection";
import WaitlistSection from "@/components/WaitlistSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <Navigation />
      <div id="home">
        <HeroSection />
      </div>
      <ValueSection />
      <SignalSampleSection />
      <div id="how-it-works">
        <HowItWorksSection />
      </div>
      <TransformationSection />
      <div id="community">
        <SocialProofSection />
      </div>
      <div id="creators">
        <CreatorSpotlightSection />
      </div>
      <div id="roadmap">
        <RoadmapSection />
      </div>
      <div id="pricing">
        <WaitlistSection />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
