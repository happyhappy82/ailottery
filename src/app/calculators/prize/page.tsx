import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import PrizeCalculator from '@/components/calculators/PrizeCalculator';

export const metadata: Metadata = {
  title: '로또 당첨금 계산기 - AI 로또 계산기',
  description: '로또 6/45의 총 판매액과 당첨자 수를 기반으로 등수별 예상 당첨금을 계산합니다.',
};

export default function PrizePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Header />
      <Navigation />

      <section className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-white mb-2">
              💰 로또 당첨금 계산기
            </h2>
            <p className="text-gray-400">
              총 판매액과 당첨자 수를 입력하면 등수별 예상 당첨금을 계산합니다.
            </p>
          </div>

          <PrizeCalculator />
        </div>
      </section>

      <Footer />
    </main>
  );
}
