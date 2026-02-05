import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full py-8 border-b border-yellow-600/30 flex flex-col items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-900/10 to-transparent pointer-events-none" />
      <Link href="/" className="flex items-center gap-6 mb-3 z-10 hover:opacity-90 transition-opacity">
        <div className="h-[1px] w-20 md:w-40 bg-gradient-to-r from-transparent via-yellow-600 to-transparent" />
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-400">
          AI 로또 계산기
        </h1>
        <div className="h-[1px] w-20 md:w-40 bg-gradient-to-l from-transparent via-yellow-600 to-transparent" />
      </Link>
      <p className="text-yellow-600 text-xs font-bold tracking-[0.3em] uppercase z-10">
        역사의 숫자로 행운을 잡아라
      </p>
    </header>
  );
}
