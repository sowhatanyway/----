import React from 'react';

export const Footer: React.FC = () => {
  return (
    <>
      {/* Credits Section (Plaster Tone #F5F4EF Above Footer, No Personal Information) */}
      <section
        id="credits"
        aria-label="제작 크레딧 및 출처 안내"
        className="py-16 min-[601px]:py-20 px-4 min-[601px]:px-6 min-[1025px]:px-4 border-t border-black/10 bg-[#F5F4EF] text-[#171717]"
      >
        <div className="max-w-[1080px] mx-auto">
          <div className="flex flex-col min-[601px]:flex-row min-[601px]:items-end justify-between gap-2 pb-5 mb-6 border-b border-black/10">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#171717]/55 block mb-1.5">
                Credits &amp; Attribution
              </span>
              <h2 className="font-serif text-2xl min-[601px]:text-3xl text-[#171717] font-medium tracking-tight break-keep">
                Credits
              </h2>
            </div>
            <p className="text-xs font-mono text-[#171717]/60 break-keep">
              Non-Commercial Academic Creation · AI Art Coding &amp; Ethics
            </p>
          </div>

          <div className="grid grid-cols-1 min-[601px]:grid-cols-2 gap-4 text-left">
            <article className="p-5 rounded-2xl bg-[#FAF9F5] border border-black/10 space-y-2 break-keep">
              <span className="text-xs font-mono uppercase tracking-wider text-[#171717]/50 block">
                01 · Human Direction
              </span>
              <h3 className="font-serif text-base font-semibold text-[#171717] break-keep">
                내가 한 일
              </h3>
              <p className="text-xs text-[#171717]/80 leading-relaxed break-keep text-pretty">
                브랜드(탬버린즈) 선정, 전체 무드 및 밝은 석고 톤 컬러·세리프 서체(Playfair Display, Bodoni Moda) 시스템 기획,
                상단 아이콘 전용 내비게이션(사운드·계정·쇼핑백) 구성과{' '}
                <strong>전체 섹션 및 인터랙티브 요소 기획</strong>(① 브랜드 서사: 일렬 컬러 원 선택·클릭 시 향 정보 노출·비겹침 2줄 감성 문구·싱잉볼 앰비언트 사운드,
                ② 취향 맞춤 향수 탐색: 화살표 스텝 이동·묵직하고 우아한 선택 사운드,
                ③ AI 페이스·코디 매처 및 브라우저 내 비전송 개인정보 안내,
                ④ 컬렉션 스토어·장바구니·로그인 흐름,
                ⑤ 카테고리 최소화 후기 게시판,
                ⑥ 행사·공지 및 구글·카카오·네이버 지도 선택형 매장 안내·하단 글리터 터치 캔버스) 및 전체 UI/UX 피드백 디렉팅
              </p>
            </article>

            <article className="p-5 rounded-2xl bg-[#FAF9F5] border border-black/10 space-y-2 break-keep">
              <span className="text-xs font-mono uppercase tracking-wider text-[#171717]/50 block">
                02 · AI Implementation
              </span>
              <h3 className="font-serif text-base font-semibold text-[#171717] break-keep">
                AI가 한 일
              </h3>
              <p className="text-xs text-[#171717]/80 leading-relaxed break-keep text-pretty">
                React/TypeScript/Tailwind CSS 웹페이지 구조 구현, Canvas 2D 컬러 미스트 및 글리터·스팽글 파티클 엔진 작성,
                Web Audio API 싱잉볼 분사음·우아한 선택 사운드 합성, 취향 추천 퀴즈·브라우저 내 페이스/코디 컬러 분석·지도 연결 로직 구현
              </p>
            </article>

            <article className="p-5 rounded-2xl bg-[#FAF9F5] border border-black/10 space-y-2 break-keep">
              <span className="text-xs font-mono uppercase tracking-wider text-[#171717]/50 block">
                03 · AI Visual Disclosure
              </span>
              <h3 className="font-serif text-base font-semibold text-[#171717] break-keep">
                AI로 만든 이미지 표시
              </h3>
              <p className="text-xs text-[#171717]/80 leading-relaxed break-keep text-pretty">
                본 페이지에 사용된 <strong>제품 스튜디오 이미지 6종, AI 아우라 조형물 4종, 코디 예시 이미지 4종, 향기 모티프 스팽글 이미지 4종(총 18장 WebP)</strong>은
                공식 스토어에서 가져온 사진이 아닌 <strong>생성형 AI로 직접 생성한 이미지</strong>입니다.
                화면의 컬러 미스트·별빛 글리터(Canvas 2D) 및 예비용 바틀 일러스트(SVG) 또한 생성형 AI를 활용해 코드로 시각화했습니다.
              </p>
            </article>

            <article className="p-5 rounded-2xl bg-[#FAF9F5] border border-black/10 space-y-2 break-keep">
              <span className="text-xs font-mono uppercase tracking-wider text-[#171717]/50 block">
                04 · Sources &amp; Notice
              </span>
              <h3 className="font-serif text-base font-semibold text-[#171717] break-keep">
                출처 및 안내
              </h3>
              <p className="text-xs text-[#171717]/80 leading-relaxed break-keep text-pretty">
                제품명(CHAMO, PUMKINI, EVENING GLOW, HOLY METAL, LALE, PERFUME CANDLE), 공식 향 노트 및 오프라인 매장 정보는
                탬버린즈(TAMBURINS) 공식 스토어를 참고했습니다. / 서체: Google Fonts(Playfair Display, Bodoni Moda), Pretendard /
                스타일: Tailwind CSS. 본 페이지는 한신대학교 &lsquo;AI아트코딩과 윤리&rsquo; 수업 과제를 위해 제작된 비상업적 창작물입니다.
              </p>
            </article>
          </div>
        </div>
      </section>

      <footer className="pt-10 pb-24 min-[601px]:pb-12 px-4 min-[601px]:px-6 min-[1025px]:px-4 border-t border-black/10 bg-[#EFECE6] text-xs text-[#171717]/70">
        <div className="max-w-[1080px] mx-auto space-y-6">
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
    </>
  );
};
