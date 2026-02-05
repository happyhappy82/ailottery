import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import TaxCalculator from '@/components/calculators/TaxCalculator';

export const metadata: Metadata = {
  title: '로또 1등 세금 계산기 - AI 로또 계산기',
  description: '로또 당첨금에 대한 세금을 계산합니다. 3억원 이하 22%, 3억원 초과 33%의 세율이 적용됩니다.',
};

export default function TaxPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Header />
      <Navigation />

      <section className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-white mb-2">
              🧾 로또 1등 세금 계산기
            </h2>
            <p className="text-gray-400">
              로또 당첨금에 대한 세금과 실수령액을 계산합니다.
            </p>
          </div>

          <TaxCalculator />
        </div>
      </section>

      <Footer />
    </main>
  );
}
