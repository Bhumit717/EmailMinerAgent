import { RajHero } from "@/components/RajHero";
import { RajFeatures } from "@/components/RajFeatures";
import { RajCourseContent } from "@/components/RajCourseContent";
import { RajCTA } from "@/components/RajCTA";
import { RajFooter } from "@/components/RajFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-black">
      <RajHero />
      <RajFeatures />
      <RajCourseContent />
      <RajCTA />
      <RajFooter />
    </div>
  );
};

export default Index;
