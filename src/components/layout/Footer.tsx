export default function Footer() {
  return (
    <footer className="mt-12 py-8 border-t border-white/10 text-center">
      <p className="text-gray-500 text-xs mb-2">
        본 서비스는 오락 목적이며, 당첨을 보장하지 않습니다.
      </p>
      <p className="text-gray-600 text-xs">
        &copy; {new Date().getFullYear()} AI 로또 계산기. 역사적 사실에 기반한 번호 생성.
      </p>
    </footer>
  );
}
