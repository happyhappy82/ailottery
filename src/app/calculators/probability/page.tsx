import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import ProbabilityCalculator from '@/components/calculators/ProbabilityCalculator';

export const metadata: Metadata = {
  title: '로또 당첨 확률 계산기 - AI 로또 계산기',
  description: '로또 6/45의 등수별 당첨 확률을 계산합니다. 구매 게임 수에 따른 누적 당첨 확률도 확인하세요.',
};

export default function ProbabilityPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Header />
      <Navigation />

      <section className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-white mb-2">
              🎯 로또 당첨 확률 계산기
            </h2>
            <p className="text-gray-400">
              로또 6/45의 등수별 당첨 확률과 구매 게임 수에 따른 누적 확률을 계산합니다.
            </p>
          </div>

          <ProbabilityCalculator />
        </div>
      </section>

      <Footer />
    </main>
  );
}
