import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="pt-12 pb-24 min-[601px]:pb-12 px-4 min-[601px]:px-6 min-[1025px]:px-4 border-t border-black/10 bg-[#EFECE6] text-xs text-[#171717]/70">
      <div className="max-w-[1080px] mx-auto space-y-8">
        {/* Top Brand & Quick Links */}
        <div className="flex flex-col min-[601px]:flex-row justify-between items-center gap-4 text-center min-[601px]:text-left">
          <div className="flex items-center space-x-3">
            <span className="font-serif text-lg font-semibold tracking-widest text-[#171717]">
              TAMBURINS
            </span>
            <span className="text-xs font-mono tracking-widest uppercase text-[#171717]/55">
              Olfactory Showcase
            </span>
          </div>
          <p className="font-mono text-xs text-[#171717]/65 break-keep">
            &copy; 2026 TAMBURINS. Sculptural Fragrance Experience. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[#171717]/80 text-xs font-mono tracking-wider">
            <a
              href="#stores-events"
              className="min-h-[40px] inline-flex items-center hover:text-[#171717] hover:underline transition-colors whitespace-nowrap"
            >
              행사 · 매장 안내
            </a>
            <a
              href="https://www.tamburins.com"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center hover:text-[#171717] hover:underline transition-colors whitespace-nowrap"
            >
              Brand Store ↗
            </a>
            <a
              href="#hero"
              className="min-h-[40px] inline-flex items-center hover:text-[#171717] hover:underline transition-colors whitespace-nowrap"
            >
              Back to Top ↑
            </a>
          </div>
        </div>

        {/* Credits Attribution Grid (No Personal Information) */}
        <div id="footer-credits" className="pt-6 border-t border-black/10">
          <div className="flex flex-col min-[601px]:flex-row min-[601px]:items-baseline justify-between gap-1 mb-4">
            <h2 className="font-serif text-xl text-[#171717] font-medium tracking-tight">
              Credits
            </h2>
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#171717]/55">
              Human &amp; AI Attribution · Non-Commercial Academic Showcase
            </span>
          </div>

          <div className="grid grid-cols-1 min-[601px]:grid-cols-2 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-[#F5F4EF]/85 border border-black/10 space-y-1.5 break-keep">
              <span className="text-xs font-mono uppercase tracking-wider text-[#171717]/55 block">
                Human Contribution
              </span>
              <h3 className="font-serif text-base font-semibold text-[#171717]">
                내가 한 일
              </h3>
              <p className="text-xs text-[#171717]/80 leading-relaxed break-keep text-pretty">
                브랜드(탬버린즈) 선정 및 감각적 전시 콘셉트 기획, 밝은 석고 톤 컬러·서체 디렉팅,
                향별 컬러 미스트 및 2줄 서사 문구 구성, 전체 UI/UX 피드백 및 수정 검수
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F4EF]/85 border border-black/10 space-y-1.5 break-keep">
              <span className="text-xs font-mono uppercase tracking-wider text-[#171717]/55 block">
                AI Contribution
              </span>
              <h3 className="font-serif text-base font-semibold text-[#171717]">
                AI가 한 일
              </h3>
              <p className="text-xs text-[#171717]/80 leading-relaxed break-keep text-pretty">
                HTML/CSS/JavaScript 웹페이지 구조 구현, Canvas 2D 컬러 미스트 및 글리터·스팽글 파티클 엔진 작성,
                Web Audio API 분사음·펜타토닉 벨 사운드 합성, 취향 추천 퀴즈 및 후기·매장 필터 로직 구현
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F4EF]/85 border border-black/10 space-y-1.5 break-keep">
              <span className="text-xs font-mono uppercase tracking-wider text-[#171717]/55 block">
                AI-Generated Visual Elements
              </span>
              <h3 className="font-serif text-base font-semibold text-[#171717]">
                AI로 만든 시각 요소 표시
              </h3>
              <p className="text-xs text-[#171717]/80 leading-relaxed break-keep text-pretty">
                본 페이지의 제품 사진은 실제 브랜드 이미지이며, 화면에 분사되는 컬러 안개 미스트,
                하단 캔버스의 글리터 별빛과 향기 모티프 스팽글 그래픽은 생성형 AI를 활용해 코드(Canvas 2D)로
                직접 생성한 시각 요소입니다.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F4EF]/85 border border-black/10 space-y-1.5 break-keep">
              <span className="text-xs font-mono uppercase tracking-wider text-[#171717]/55 block">
                Sources &amp; Notice
              </span>
              <h3 className="font-serif text-base font-semibold text-[#171717]">
                출처 및 안내
              </h3>
              <p className="text-xs text-[#171717]/80 leading-relaxed break-keep text-pretty">
                제품명(CHAMO, PUMKINI, EVENING GLOW, HOLY METAL, LALE, PERFUME CANDLE), 공식 향 노트,
                제품 사진 및 오프라인 매장 정보는 탬버린즈(TAMBURINS) 공식 스토어를 참고했습니다.
                / 서체: Google Fonts(Playfair Display, Bodoni Moda), Pretendard / 스타일: Tailwind CSS.
                본 페이지는 한신대학교 &lsquo;AI아트코딩과 윤리&rsquo; 수업 과제를 위해 제작된 비상업적 교육용 창작물입니다.
              </p>
            </div>
          </div>
        </div>

        {/* Academic / AI Recreation Credit Notice */}
        <div className="pt-5 border-t border-black/10 text-center">
          <p className="text-xs text-[#171717]/75 font-medium tracking-tight leading-relaxed break-keep text-pretty">
            본 웹페이지는 「AI 아트코딩과 윤리」 강의를 통해 AI로 재현한 교육용 페이지입니다.
          </p>
          <p className="text-xs font-mono text-[#171717]/55 mt-1 break-keep text-pretty">
            Recreated with AI for the &ldquo;AI Art Coding &amp; Ethics&rdquo; Lecture · Educational Showcase Credit
          </p>
        </div>
      </div>
    </footer>
  );
};
