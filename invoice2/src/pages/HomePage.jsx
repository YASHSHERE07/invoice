import FeaturesSection from "./Home/FeaturesSection.jsx";
import StepsSection from "./Home/StepsSection.jsx";
import CTASection from "./Home/CTASection.jsx";
import Bento from "./Home/Bento.jsx";
import Hero from "./Home/Hero.jsx";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#] text-slate-900">
      <main className="pb-24 pt-16 space-y-10">
        <Hero />
        <Bento />
        <FeaturesSection />
        <CTASection />
      </main>
    </div>
  );
}
