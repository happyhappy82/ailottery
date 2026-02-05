"use client";

import Header from "@/components/layout/Header";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import DrawCountdown from "@/components/lotto/DrawCountdown";
import LatestDrawResult from "@/components/lotto/LatestDrawResult";
import CardCollection from "@/components/cards/CardCollection";
import CardSlot from "@/components/cards/CardSlot";
import GeneratedResults from "@/components/lotto/GeneratedResults";
import GenerateOverlay from "@/components/generate/GenerateOverlay";
import { useCardSelection } from "@/hooks/useCardSelection";
import { useNumberGenerator } from "@/hooks/useNumberGenerator";
import { useLatestDraw } from "@/hooks/useLatestDraw";

export default function HomePage() {
  const { data: latestDraw, isLoading: drawLoading } = useLatestDraw();
  const cardSelection = useCardSelection();
  const generator = useNumberGenerator();

  const handleGenerate = () => {
    generator.generate(cardSelection.selectedCards);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 pb-24">
      <Header />
      <Navigation />

      {/* Draw info section */}
      <section className="container mx-auto px-4 py-6">
        <DrawCountdown />
        <div className="mt-4">
          <LatestDrawResult data={latestDraw} loading={drawLoading} />
        </div>
      </section>

      {/* Card collection section */}
      <section className="container mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-white mb-4">
          카드를 선택하여 번호를 생성하세요
        </h2>
        <CardCollection selection={cardSelection} />
      </section>

      {/* Generated results section */}
      {generator.results.length > 0 && (
        <section className="container mx-auto px-4 py-6 animate-fadeIn">
          <GeneratedResults
            results={generator.results}
            onRegenerate={handleGenerate}
            onClear={generator.clearResults}
          />
        </section>
      )}

      {/* Bottom fixed card slot */}
      <CardSlot
        selectedCards={cardSelection.selectedCards}
        maxSlots={5}
        onRemove={cardSelection.deselectCard}
        onGenerate={handleGenerate}
        isGenerating={generator.state.isGenerating}
      />

      {/* Fullscreen generate animation */}
      <GenerateOverlay
        isActive={generator.state.isGenerating}
        phase={generator.state.animationPhase}
        selectedCards={cardSelection.selectedCards}
        results={generator.results}
        onClose={() => {}}
      />

      <Footer />
    </main>
  );
}
