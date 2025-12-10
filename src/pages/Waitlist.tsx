import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WaitlistSection from "@/components/WaitlistSection";

const Waitlist = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <WaitlistSection />
      <Footer />
    </div>
  );
};

export default Waitlist;
