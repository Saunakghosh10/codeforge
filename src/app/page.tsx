import { ExercisePreview } from "@/components/landing/exercise-preview";
import { Faq } from "@/components/landing/faq";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { Footer } from "@/components/landing/footer";
import { Gamification } from "@/components/landing/gamification";
import { Hero } from "@/components/landing/hero";
import { LanguageGrid } from "@/components/landing/language-grid";
import { LearningSteps } from "@/components/landing/learning-steps";
import { Navbar } from "@/components/landing/navbar";
import { Pricing } from "@/components/landing/pricing";
import { StatsBar } from "@/components/landing/stats-bar";
import { Testimonials } from "@/components/landing/testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <StatsBar />
        <ExercisePreview />
        <FeatureGrid />
        <LearningSteps />
        <LanguageGrid />
        <Gamification />
        <Testimonials />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
