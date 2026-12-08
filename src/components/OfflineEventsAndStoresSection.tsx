import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  OFFLINE_EVENTS,
  BRAND_NOTICES,
  STORE_REGION_PRESETS,
  CURATED_STORE_DIRECTORY
} from '../data/eventsAndNotices.ts';
import { CuratedStoreGuide, MapProviderId } from '../types.ts';
import {
  Calendar,
  MapPin,
  Megaphone,
  ChevronDown,
  ChevronUp,
  Search,
  ExternalLink,
  Clock,
  Sparkles,
  Compass,
  Navigation,
  Pin as PinIcon
} from 'lucide-react';

const MAP_PROVIDERS: {
  id: MapProviderId;
  label: string;
  shortDesc: string;
  dotColor: string;
  accentBg: string;
  accentText: string;
  codeTag: string;
}[] = [
  {
    id: 'google',
    label: '구글맵',
    shortDesc: 'Google 지도 새 창 연결',
    dotColor: '#4285F4',
    accentBg: '#171717',
    accentText: '#FFFFFF',
    codeTag: 'GOOGLE MAPS'
  },
  {
    id: 'kakao',
    label: '카카오맵',
    shortDesc: '카카오 길찾기 연결',
    dotColor: '#FEE500',
    accentBg: '#FEE500',
    accentText: '#191919',
    codeTag: 'KAKAO MAP'
  },
  {
    id: 'naver',
    label: '네이버지도',
    shortDesc: '네이버 지도 연결',
    dotColor: '#03C75A',
    accentBg: '#03C75A',
    accentText: '#FFFFFF',
    codeTag: 'NAVER MAP'
  }
];

function normalizeTamburinsQuery(rawQuery: string): string {
  const trimmed = rawQuery.trim();
  if (!trimmed) return '탬버린즈 서울 플래그십 스토어';
  return trimmed.toLowerCase().includes('tamburins') || trimmed.includes('탬버린즈')
    ? trimmed
    : `탬버린즈 ${trimmed}`;
}

function buildExternalMapUrl(provider: MapProviderId, rawQuery: string): string {
  const q = normalizeTamburinsQuery(rawQuery);
  const encoded = encodeURIComponent(q);
  if (provider === 'kakao') {
    return `https://map.kakao.com/link/search/${encoded}`;
  }
  if (provider === 'naver') {
    return `https://map.naver.com/p/search/${encoded}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encoded}`;
}

interface StoreDirectoryLocatorProps {
  provider: MapProviderId;
  activePresetId: string;
  activeQuery: string;
  onResetToSeoul: () => void;
  onSwitchProvider: (provider: MapProviderId) => void;
}

const StoreDirectoryLocator: React.FC<StoreDirectoryLocatorProps> = ({
  provider,
  activePresetId,
  activeQuery,
  onResetToSeoul,
  onSwitchProvider
}) => {
  const activeProviderMeta =
    MAP_PROVIDERS.find((p) => p.id === provider) ?? MAP_PROVIDERS[0];

  const filteredStores = useMemo<CuratedStoreGuide[]>(() => {
    if (activePresetId) {
      if (activePresetId === 'seoul') {
        return CURATED_STORE_DIRECTORY.filter((s) => s.area.includes('서울'));
      }
      return CURATED_STORE_DIRECTORY.filter((s) => s.regionId === activePresetId);
    }

    const q = activeQuery
      .replace(/탬버린즈|tamburins|플래그십|스토어/gi, '')
      .trim()
      .toLowerCase();
    if (!q) return CURATED_STORE_DIRECTORY;

    const tokens = q.split(/\s+/).filter(Boolean);
    return CURATED_STORE_DIRECTORY.filter((store) => {
      const haystack = [
        store.name,
        store.area,
        store.districtHint,
        store.address,
        store.feature,
        store.mapQuery,
        ...store.keywords
      ]
        .join(' ')
        .toLowerCase();
      return tokens.some((token) => haystack.includes(token));
    });
  }, [activePresetId, activeQuery]);

  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);

  useEffect(() => {
    if (filteredStores.length > 0) {
      setSelectedGuideId(filteredStores[0].id);
    } else {
      setSelectedGuideId(null);
    }
  }, [filteredStores]);

  const selectedGuide =
    filteredStores.find((s) => s.id === selectedGuideId) || null;

  const targetQuery = selectedGuide
    ? selectedGuide.mapQuery
    : normalizeTamburinsQuery(activeQuery);

  const primaryExternalUrl = buildExternalMapUrl(provider, targetQuery);

  return (
    <div className="grid grid-cols-1 min-[601px]:grid-cols-2 min-[1025px]:grid-cols-12 gap-5 min-[601px]:gap-6 items-stretch">
      {/* Left: Filterable Store Directory */}
      <div className="min-[1025px]:col-span-5 flex flex-col bg-white/75 rounded-3xl border border-black/10 p-4 min-[601px]:p-5 shadow-sm max-h-[380px] min-[601px]:max-h-[520px] min-w-0">
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-black/8">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
              style={{ backgroundColor: activeProviderMeta.dotColor }}
            />
            <span className="text-xs font-medium text-[#171717] truncate">
              오프라인 매장 목록 ({activeProviderMeta.label})
            </span>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#171717]/55 whitespace-nowrap shrink-0">
            {filteredStores.length}곳
          </span>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {filteredStores.length === 0 ? (
            <div className="py-10 px-3 text-center space-y-3">
              <p className="text-xs text-[#171717]/70 leading-relaxed break-keep text-pretty">
                주요 스토어 목록에 일치하는 지점이 없어도 입력하신 검색어로{' '}
                <strong className="font-semibold text-[#171717]">
                  {activeProviderMeta.label}
                </strong>
                에서 매장을 바로 검색할 수 있습니다.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <a
                  href={primaryExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap border border-black/10"
                  style={{
                    backgroundColor: activeProviderMeta.accentBg,
                    color: activeProviderMeta.accentText
                  }}
                >
                  <span>&lsquo;{targetQuery}&rsquo; 바로 검색</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={onResetToSeoul}
                  className="min-h-[44px] text-xs underline underline-offset-4 text-[#171717]/75 hover:text-[#171717] cursor-pointer whitespace-nowrap px-3 py-2"
                >
                  서울 주요 매장 보기
                </button>
              </div>
            </div>
          ) : (
            filteredStores.map((store) => {
              const active = store.id === selectedGuide?.id;
              const storeUrl = buildExternalMapUrl(provider, store.mapQuery);
              return (
                <div
                  key={store.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedGuideId(store.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedGuideId(store.id);
                    }
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FAF9F5] border-[#171717] shadow-sm'
                      : 'bg-white/70 border-black/8 hover:border-black/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-serif text-base font-medium text-[#171717] leading-snug break-keep">
                      {store.name}
                    </h4>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#EFECE6] text-[#171717]/80 border border-black/10 shrink-0 whitespace-nowrap">
                      {store.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#171717]/70 mt-1 leading-relaxed break-keep">
                    {store.address}
                  </p>
                  <p className="text-xs font-mono text-[#171717]/55 mt-1 break-keep">
                    {store.hours}
                  </p>
                  <div className="mt-2.5 flex items-center justify-end">
                    <a
                      href={storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="min-h-[40px] min-[601px]:min-h-0 inline-flex items-center gap-1 text-xs font-medium text-[#171717]/80 hover:text-[#171717] underline underline-offset-2 whitespace-nowrap"
                    >
                      <span>{activeProviderMeta.label}에서 열기</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right: Keyless Store Location Card + Multi-Map Open Buttons */}
      <div className="min-[1025px]:col-span-7 relative w-full min-h-[380px] min-[601px]:min-h-[480px] min-[1025px]:h-[520px] rounded-3xl overflow-hidden border border-black/12 shadow-lg bg-[#F5F2EB] flex flex-col justify-between p-5 min-[601px]:p-7 min-w-0">
        {/* Subtle Architectural Grid Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(23,23,23,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.06) 1px, transparent 1px)',
            backgroundSize: '36px 36px'
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-25"
          style={{ backgroundColor: activeProviderMeta.dotColor }}
        />

        {/* Top Header Badge */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border border-black/10 shadow-xs">
            <span
              className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
              style={{ backgroundColor: activeProviderMeta.dotColor }}
            />
            <span className="text-xs font-semibold text-[#171717] whitespace-nowrap">
              {activeProviderMeta.label} 위치 안내
            </span>
          </div>

          <span className="text-xs font-mono text-[#171717]/55 whitespace-nowrap">
            {activeProviderMeta.codeTag} LINK
          </span>
        </div>

        {/* Center Selected Store Details Card (Address, Hours, Feature, Map Buttons) */}
        <div className="relative z-10 my-auto py-4">
          <div className="bg-white/92 backdrop-blur-sm rounded-2xl border border-black/10 p-5 min-[601px]:p-6 shadow-sm space-y-4">
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 border border-black/10 shadow-xs"
                style={{
                  backgroundColor: activeProviderMeta.accentBg,
                  color: activeProviderMeta.accentText
                }}
              >
                <Navigation className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-mono tracking-[0.12em] uppercase text-[#171717]/55 block break-keep">
                  {selectedGuide
                    ? `${selectedGuide.area} · ${selectedGuide.badge}`
                    : 'STORE SEARCH QUERY'}
                </span>
                <h4 className="font-serif text-xl min-[601px]:text-2xl text-[#171717] font-medium leading-snug mt-0.5 break-keep text-pretty">
                  {selectedGuide ? selectedGuide.name : targetQuery}
                </h4>
              </div>
            </div>

            {selectedGuide ? (
              <div className="space-y-2.5 pt-1 border-t border-black/8 text-xs text-[#171717]/80">
                <div className="flex items-start gap-2 pt-2">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="font-semibold text-[#171717] mr-1.5">주소:</span>
                    <span className="break-keep">{selectedGuide.address}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#171717]/55 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="font-semibold text-[#171717] mr-1.5">운영시간:</span>
                    <span className="font-mono break-keep">{selectedGuide.hours}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="font-semibold text-[#171717] mr-1.5">매장 특징:</span>
                    <span className="leading-relaxed break-keep">{selectedGuide.feature}</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#171717]/70 leading-relaxed break-keep">
                아래 지도 앱 연결 버튼을 선택하시면 &lsquo;{targetQuery}&rsquo;의 실시간 위치와 길찾기 화면이 새 창으로 열립니다.
              </p>
            )}

            {/* All 3 Map Launch Buttons (No API Key Needed, Zero Wrapping Clipping) */}
            <div className="pt-2 flex flex-wrap gap-2">
              {MAP_PROVIDERS.map((p) => {
                const isActive = p.id === provider;
                const mapHref = buildExternalMapUrl(p.id, targetQuery);
                return (
                  <a
                    key={p.id}
                    href={mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onSwitchProvider(p.id)}
                    className={`min-h-[44px] flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-semibold transition-all shadow-xs whitespace-nowrap border ${
                      isActive
                        ? 'border-black/15 shadow-sm'
                        : 'bg-white text-[#171717] border-black/15 hover:border-black'
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: p.accentBg, color: p.accentText }
                        : undefined
                    }
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0 border border-black/15"
                      style={{ backgroundColor: p.dotColor }}
                    />
                    <span>{p.label} 새 창 열기</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/10 text-xs text-[#171717]/65">
          <p className="leading-relaxed break-keep text-pretty">
            별도 API 키 없이 구글맵·카카오맵·네이버지도 새 창 연결로 즉시 길찾기를 이용하실 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
};

export const OfflineEventsAndStoresSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'events' | 'notices'>('all');
  const [expandedNoticeId, setExpandedNoticeId] = useState<string | null>(BRAND_NOTICES[0]?.id ?? null);

  // Shared Store Locator State across Google / Kakao / Naver
  const [mapProvider, setMapProvider] = useState<MapProviderId>('google');
  const [activePresetId, setActivePresetId] = useState<string>('seoul');
  const [searchInput, setSearchInput] = useState<string>('');
  const [queryRequest, setQueryRequest] = useState<{ query: string; nonce: number }>({
    query: STORE_REGION_PRESETS[0].query,
    nonce: 1
  });

  const locatorRef = useRef<HTMLDivElement | null>(null);

  const handleLocateEventVenue = (storeQuery: string) => {
    setActivePresetId('');
    setSearchInput(storeQuery);
    setQueryRequest({ query: storeQuery, nonce: Date.now() });
    if (locatorRef.current) {
      locatorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePresetClick = (preset: { id: string; query: string }) => {
    setActivePresetId(preset.id);
    setSearchInput('');
    setQueryRequest({ query: preset.query, nonce: Date.now() });
  };

  const handleResetToSeoul = () => {
    handlePresetClick(STORE_REGION_PRESETS[0]);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setActivePresetId('');
    setQueryRequest({ query: searchInput.trim(), nonce: Date.now() });
  };

  return (
    <section
      id="stores-events"
      className="py-20 min-[601px]:py-24 px-4 min-[601px]:px-6 min-[1025px]:px-4 max-w-[1080px] mx-auto border-t border-black/10 overflow-x-clip"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col min-[601px]:flex-row min-[601px]:items-end justify-between mb-12 gap-6">
        <div className="min-w-0">
          <span className="text-xs tracking-[0.3em] text-[#171717]/60 uppercase block mb-2 font-mono">
            Exhibitions · Notices · Flagship Stores
          </span>
          <h2 className="font-serif text-3xl min-[601px]:text-4xl min-[1025px]:text-5xl text-[#171717] font-light tracking-tight leading-tight break-keep text-pretty">
            Offline Events &amp; Store Locator
          </h2>
          <p className="text-[13px] min-[601px]:text-sm text-[#171717]/70 mt-3 max-w-2xl leading-relaxed break-keep text-pretty">
            탬버린즈의 최신 오프라인 전시·팝업 행사와 매장 공지사항을 확인하고,
            원하는 지도 서비스를 선택해 가까운 오프라인 매장의 위치를 바로 찾아보세요.
          </p>
        </div>

        {/* Section Filter Tabs */}
        <div className="flex flex-wrap gap-2 shrink-0 max-w-full">
          {(
            [
              { id: 'all', label: '행사 & 공지 전체' },
              { id: 'events', label: '오프라인 전시·행사' },
              { id: 'notices', label: '공지사항' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] min-[601px]:min-h-[38px] px-3.5 min-[601px]:px-4 py-2 rounded-full text-xs border transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#171717] text-white border-[#171717] shadow-sm'
                  : 'bg-white/75 text-[#171717]/75 border-black/15 hover:border-black'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Part 1: Offline Exhibitions & Pop-Up Events */}
      {(activeTab === 'all' || activeTab === 'events') && (
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-5">
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
            <h3 className="font-serif text-2xl text-[#171717] font-normal break-keep">
              오프라인 전시 및 팝업 행사
            </h3>
          </div>

          <div className="grid grid-cols-1 min-[601px]:grid-cols-2 gap-6">
            {OFFLINE_EVENTS.map((evt) => (
              <article
                key={evt.id}
                className="glass-card rounded-3xl p-6 min-[601px]:p-7 border border-black/10 flex flex-col justify-between transition-all hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-mono tracking-[0.14em] uppercase text-[#171717]/55">
                      {evt.category}
                    </span>
                    <span
                      className="text-xs font-medium px-2.5 py-0.5 rounded-full text-[#171717] border border-black/10 whitespace-nowrap"
                      style={{ backgroundColor: `${evt.scentColor}26` }}
                    >
                      {evt.status}
                    </span>
                  </div>

                  <h4 className="font-serif text-xl min-[601px]:text-2xl text-[#171717] font-medium leading-snug break-keep text-pretty">
                    {evt.title}
                  </h4>
                  <p className="text-xs text-[#171717]/60 mt-1 break-keep">{evt.subtitle}</p>

                  <p className="text-xs text-[#171717]/80 mt-4 leading-relaxed break-keep text-pretty">
                    {evt.description}
                  </p>

                  <div className="mt-4 p-3.5 rounded-2xl bg-white/70 border border-black/8 space-y-1.5 text-xs text-[#171717]/75">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#171717]/50 shrink-0" />
                      <span className="font-mono text-xs tabular-nums">{evt.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span className="break-keep">
                        {evt.venueName} ({evt.regionLabel})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-black/8 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#171717]/60 break-keep">
                    {evt.highlightNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleLocateEventVenue(evt.storeSearchQuery)}
                    className="min-h-[44px] min-[601px]:min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717] text-white text-xs font-medium hover:bg-black transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>매장 위치 보기</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Part 2: Store Notices & Announcements */}
      {(activeTab === 'all' || activeTab === 'notices') && (
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-5">
            <Megaphone className="w-4 h-4 text-[#D4AF37]" />
            <h3 className="font-serif text-2xl text-[#171717] font-normal break-keep">
              전시 · 매장 공지사항 (Notices)
            </h3>
          </div>

          <div className="bg-white/75 rounded-3xl border border-black/10 divide-y divide-black/8 overflow-hidden shadow-sm">
            {BRAND_NOTICES.map((notice) => {
              const isOpen = expandedNoticeId === notice.id;
              return (
                <div key={notice.id} className="transition-colors hover:bg-white/60">
                  <button
                    type="button"
                    onClick={() => setExpandedNoticeId(isOpen ? null : notice.id)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[52px] px-5 min-[601px]:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-w-0">
                      <div className="flex items-center gap-2 shrink-0">
                        {notice.isPinned && (
                          <PinIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                        )}
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#EFECE6] text-[#171717]/80 border border-black/10 whitespace-nowrap">
                          {notice.tag}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-[#171717] leading-snug break-keep text-pretty">
                        {notice.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-mono tabular-nums text-[#171717]/55 hidden sm:inline">
                        {notice.date}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#171717]/60" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#171717]/60" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 min-[601px]:px-6 pb-5 pt-1 text-xs text-[#171717]/75 space-y-2 border-t border-black/5 bg-[#FAF9F5]/60">
                      <p className="font-medium text-[#171717] break-keep">{notice.summary}</p>
                      <p className="leading-relaxed break-keep">{notice.details}</p>
                      <span className="block sm:hidden text-xs font-mono tabular-nums text-[#171717]/55 pt-1">
                        등록일: {notice.date}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Part 3: Multi-Provider Offline Store Locator (Google / Kakao / Naver) */}
      <div ref={locatorRef} className="scroll-mt-24 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="min-w-0 flex-1 basis-full min-[1025px]:basis-auto">
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <h3 className="font-serif text-2xl min-[601px]:text-3xl text-[#171717] font-normal break-keep">
                오프라인 매장 위치 찾기
              </h3>
            </div>
            <p className="text-xs text-[#171717]/65 break-keep text-pretty">
              구글맵·카카오맵·네이버지도 중 원하는 지도 서비스를 선택하여 탬버린즈 매장의 주소·운영시간과 길찾기를 확인하세요.
            </p>
          </div>

          {/* 3-Provider Map Switcher (flex-wrap prevents right-edge clipping) */}
          <div
            role="tablist"
            aria-label="지도 서비스 선택"
            className="flex flex-wrap items-center p-1 rounded-2xl min-[601px]:rounded-full bg-[#EFECE6] border border-black/10 gap-1 w-full min-[601px]:w-auto max-w-full shrink-0"
          >
            {MAP_PROVIDERS.map((provider) => {
              const active = mapProvider === provider.id;
              return (
                <button
                  key={provider.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMapProvider(provider.id)}
                  className={`flex-1 min-[601px]:flex-initial min-h-[44px] min-[601px]:min-h-[38px] flex items-center justify-center gap-1.5 px-3 min-[601px]:px-4 py-2 rounded-xl min-[601px]:rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#171717] text-white shadow-sm'
                      : 'text-[#171717]/70 hover:text-[#171717]'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0 border border-black/15"
                    style={{ backgroundColor: provider.dotColor }}
                  />
                  <span>{provider.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Shared Search & Region Filter Bar (flex-wrap + min-w-0 prevents search/button overflow) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap gap-2 min-w-0 max-w-full">
            {STORE_REGION_PRESETS.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className={`min-h-[44px] min-[601px]:min-h-[36px] px-3.5 py-2 rounded-full text-xs border transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#171717] text-white border-[#171717] shadow-sm'
                      : 'bg-white/80 text-[#171717]/75 border-black/15 hover:border-black'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full min-[1025px]:w-80 max-w-full min-w-0"
          >
            <div className="relative flex-1 min-w-[160px]">
              <Search className="w-3.5 h-3.5 text-[#171717]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="지역·매장 검색 (예: 성수, 부산)"
                aria-label="오프라인 매장 지역 검색"
                className="w-full min-h-[44px] min-[601px]:min-h-[38px] pl-9 pr-3 py-2 text-xs rounded-full bg-white/90 border border-black/15 focus:outline-none focus:border-[#171717] text-[#171717] placeholder:text-[#171717]/40"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] min-[601px]:min-h-[38px] px-4 py-2 rounded-full bg-[#171717] text-white text-xs font-medium hover:bg-black transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              찾기
            </button>
          </form>
        </div>

        {/* Keyless Unified Store Location View (Google / Kakao / Naver) */}
        <StoreDirectoryLocator
          provider={mapProvider}
          activePresetId={activePresetId}
          activeQuery={queryRequest.query}
          onResetToSeoul={handleResetToSeoul}
          onSwitchProvider={setMapProvider}
        />
      </div>
    </section>
  );
};
