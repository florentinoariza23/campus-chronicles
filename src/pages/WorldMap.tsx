import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Eye,
  EyeOff,
  Maximize2,
  Sparkles,
  ZoomIn,
  ZoomOut,
  ChevronRight,
  Scroll,
  CheckCircle2,
} from 'lucide-react';
import { BUILDINGS } from '../data/buildings';
import { COLLEGES, DISTRICTS } from '../data/colleges';
import { QUESTS } from '../data/quests';
import { useGame } from '../context/GameContext';
import { Building } from '../types';
import { BuildingArtwork } from '../components/map/BuildingArtwork';
import { QuestModal } from '../components/quest/QuestModal';

const STAGE_BADGES = [
  { zh: 'Stage 0 · 迷雾待探（可点击发现）', en: 'Stage 0 · Unexplored (Click to Discover)', cls: 'bg-[#5A564C] text-[#FCE8B2]' },
  { zh: 'Stage 1 · 初醒石殿', en: 'Stage 1 · Discovered', cls: 'bg-[#7A7365] text-[#FFF8E7]' },
  { zh: 'Stage 2 · 灯火苏醒', en: 'Stage 2 · Inhabited', cls: 'bg-[#526B4D] text-[#FFF8E7]' },
  { zh: 'Stage 3 · 繁荣盛景', en: 'Stage 3 · Flourishing', cls: 'bg-gradient-to-r from-[#B8862D] to-[#96611B] text-[#FFFBEB]' },
];

export const WorldMap: React.FC = () => {
  const {
    player,
    buildingProgress,
    questProgress,
    settings,
    lang,
    toggleFog,
    openBuildingDetail,
    setActivePage,
  } = useGame();

  const getFitZoom = () => {
    if (typeof window === 'undefined') return 1;
    const vw = window.innerWidth - 48;
    const vh = window.innerHeight - 165;
    const fitW = vw / 1290;
    const fitH = vh / 770;
    const fit = Math.min(1, fitW, fitH);
    return Math.max(0.64, Number(fit.toFixed(2)));
  };

  const [zoom, setZoom] = useState<number>(getFitZoom);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const [previewBuilding, setPreviewBuilding] = useState<Building | null>(null);
  const [activeDiscoverQuestId, setActiveDiscoverQuestId] = useState<string | null>(null);

  const playerCollege =
    COLLEGES.find((c) => c.id === player?.collegeId) ||
    (player?.collegeId === 'seventh' ? COLLEGES.find((c) => c.id === 'yongping') : undefined) ||
    COLLEGES[0];

  const discoveredCount = BUILDINGS.filter(
    (b) => buildingProgress[b.id]?.isDiscovered
  ).length;
  const stage3Count = BUILDINGS.filter(
    (b) => buildingProgress[b.id]?.currentStage === 3
  ).length;

  const handleZoom = (delta: number) => {
    setZoom((prev) => Math.min(1.85, Math.max(0.65, Number((prev + delta).toFixed(2)))));
  };

  const resetView = () => {
    setZoom(getFitZoom());
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    const target = e.target as Element | null;
    if (target && target.closest('[data-building-node="true"]')) {
      // Do not start map drag when pressing directly on a building button
      return;
    }
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const maxOffset = 340 * zoom;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragStartRef.current.panX + dx)),
      y: Math.max(-maxOffset * 0.72, Math.min(maxOffset * 0.72, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    handleZoom(delta);
  };

  const dailyQuests = QUESTS.filter((q) => q.category === 'daily');

  return (
    <div className="relative w-full h-[calc(100vh-9.5rem)] min-h-[520px] overflow-hidden rounded-xl border-2 border-[#7C5C38] bg-[#231F1B] shadow-2xl select-none">
      {/* Interactive Pannable & Zoomable Parchment Canvas */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onWheel={handleWheel}
        className={`w-full h-full flex items-center justify-center overflow-hidden ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: isDragging ? 'none' : 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="relative w-[1280px] h-[760px] shrink-0 rounded-lg overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.85)]"
        >
          {/* Layer 1: Hand-Painted Parchment Terrain Base */}
          <img
            src="./assets/map/parchment-map.jpg"
            alt="CUHK-Shenzhen Fantasy Parchment Map"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none brightness-[0.98] contrast-[1.03]"
          />

          {/* Subtle Warm Parchment Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, transparent 58%, rgba(58, 40, 22, 0.42) 100%)',
            }}
          />

          {/* Layer 2: Cartographic Paths & Upper-Middle-Lower Campus Spine SVG */}
          <svg
            viewBox="0 0 1280 760"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <g
              stroke="#5C432D"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              strokeLinecap="round"
              opacity="0.55"
              fill="none"
            >
              {/* Lower Campus Million Avenue -> Library -> Middle Campus Fairy Lake & Conservatory */}
              <path d="M 985 510 L 602 494 L 448 372" />
              <path d="M 448 372 L 640 245 L 820 395" />
              {/* Middle Campus Fairy Lake up to Upper Campus Colleges & Sunset Ridge */}
              <path d="M 448 372 Q 350 300 256 212" />
              <path d="M 256 212 Q 340 160 435 136" />
              <path d="M 435 136 Q 540 185 640 245" />
              {/* Library to TA-TD Cloisters to Chengdao & Phase II Bell Spire */}
              <path d="M 602 494 L 820 395 L 1050 296" />
              {/* Library to Pandora/Shaw & Sports Arena */}
              <path d="M 602 494 L 742 608" />
              <path d="M 448 372 Q 340 480 282 577" />
              {/* Library to Liwen Hall */}
              <path d="M 602 494 L 435 585" />
            </g>

            {/* Cartographic Compass Rose in Bottom-Right */}
            <g transform="translate(1190, 675)" opacity="0.72">
              <circle cx="0" cy="0" r="42" stroke="#493729" strokeWidth="1.5" fill="#E9D9B7" fillOpacity="0.45" />
              <circle cx="0" cy="0" r="34" stroke="#493729" strokeWidth="0.8" strokeDasharray="3 3" fill="none" />
              <polygon points="0,-36 7,-7 0,-13 -7,-7" fill="#8C3333" />
              <polygon points="0,36 6,7 0,13 -6,7" fill="#493729" />
              <polygon points="36,0 7,6 13,0 7,-6" fill="#493729" />
              <polygon points="-36,0 -7,6 -13,0 -7,-6" fill="#493729" />
              <text x="0" y="-42" textAnchor="middle" fill="#493729" fontSize="11" fontWeight="bold">
                N · 上园依山
              </text>
            </g>

            {/* Map Cartouche Banner Top-Center */}
            <g transform="translate(640, 42)">
              <rect
                x="-215"
                y="-22"
                width="430"
                height="42"
                rx="6"
                fill="#EFE1C2"
                fillOpacity="0.9"
                stroke="#7C5C38"
                strokeWidth="2"
              />
              <text
                x="0"
                y="-2"
                textAnchor="middle"
                fill="#493729"
                fontSize="14"
                fontWeight="bold"
                letterSpacing="2"
              >
                REALM OF NYLON · 港中深上中下三园疆域图
              </text>
              <text x="0" y="13" textAnchor="middle" fill="#6E5A49" fontSize="10">
                {lang === 'zh'
                  ? '上园六书院山林 · 中园神仙湖与音乐学院 · 下园教学与逸夫中轴'
                  : 'Upper 6 Colleges · Middle Fairy Lake & Music · Lower Academic Axis'}
              </text>
            </g>
          </svg>

          {/* Layer 3: District Calligraphic Labels */}
          {DISTRICTS.map((dist) => (
            <div
              key={dist.id}
              style={{
                left: `${dist.labelPosition.x}%`,
                top: `${dist.labelPosition.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10"
            >
              <div className="px-2.5 py-0.5 rounded border border-[#7C5C38]/40 bg-[#EFE1C2]/75 backdrop-blur-[1px] text-center shadow-sm">
                <div className="text-[11px] font-bold tracking-wider text-[#493729]/90 uppercase">
                  {lang === 'zh' ? dist.nameZh : dist.name}
                </div>
              </div>
            </div>
          ))}

          {/* Layer 4: Dynamic Per-Region Fog of War Overlay */}
          {settings.showFog &&
            BUILDINGS.map((b) => {
              const bp = buildingProgress[b.id];
              if (bp?.isDiscovered) return null;
              return (
                <div
                  key={`fog-${b.id}`}
                  style={{
                    left: `${b.mapPosition.x}%`,
                    top: `${b.mapPosition.y}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-60 h-48 pointer-events-none z-10 animate-fog-drift"
                >
                  <div
                    className="w-full h-full rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(212,210,200,0.82) 0%, rgba(182,179,168,0.52) 46%, rgba(167,166,155,0) 74%)',
                    }}
                  />
                </div>
              );
            })}

          {/* Layer 5: Interactive 2.5D Campus Buildings (Stable Anchor Wrapper + Motion Button) */}
          {BUILDINGS.map((b) => {
            const bp = buildingProgress[b.id];
            const stage = bp?.currentStage ?? 0;
            const isSelected = previewBuilding?.id === b.id;

            return (
              <div
                key={b.id}
                style={{
                  left: `${b.mapPosition.x}%`,
                  top: `${b.mapPosition.y}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isSelected ? 'z-30' : 'z-20'
                }`}
              >
                <motion.button
                  type="button"
                  data-building-node="true"
                  whileHover={{ scale: 1.08, y: -4 }}
                  whileTap={{ scale: 0.96 }}
                  onPointerDown={(e) => {
                    // Stop propagation so map drag handler never hijacks building clicks
                    e.stopPropagation();
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewBuilding(b);
                  }}
                  className="relative flex flex-col items-center cursor-pointer group focus:outline-none"
                >
                  {/* Selection Pulse Ring */}
                  {isSelected && (
                    <span className="absolute inset-2 rounded-full border-2 border-[#E9B85D] animate-ping opacity-55 pointer-events-none" />
                  )}

                  <BuildingArtwork
                    archetype={b.archetype}
                    stage={stage}
                    size={108}
                    bannerColor={playerCollege.bannerColor}
                  />

                  {/* Nameplate Scroll Tag underneath Building */}
                  <div
                    className={`-mt-3 mx-auto px-2.5 py-1 rounded-md border text-center transition-all shadow-md whitespace-nowrap group-hover:border-[#E9B85D] ${
                      stage === 0
                        ? 'bg-[#38352F]/92 border-[#C49A50]/75 text-[#F4EAD2]'
                        : stage === 3
                        ? 'bg-gradient-to-r from-[#493729] via-[#5E4531] to-[#493729] border-[#E9B85D] text-[#FCE8B2]'
                        : 'bg-[#F3E5C7]/95 border-[#8B6B43] text-[#493729]'
                    }`}
                  >
                    <div className="text-xs font-bold leading-tight flex items-center justify-center gap-1">
                      {stage === 0 && <Compass className="w-3 h-3 text-[#E9B85D]" />}
                      {stage === 3 && <Sparkles className="w-3 h-3 text-[#E9B85D]" />}
                      <span>{lang === 'zh' ? b.nameZh : b.name}</span>
                    </div>
                    <div className="text-[10px] opacity-85 leading-tight">
                      {stage === 0
                        ? lang === 'zh'
                          ? `${b.campusRealName.zh} · 点击探索`
                          : `${b.campusRealName.en} · Click`
                        : lang === 'zh'
                        ? b.campusRealName.zh
                        : b.campusRealName.en}
                    </div>

                    {/* Stage Dots Indicator */}
                    <div className="flex items-center justify-center gap-1 mt-0.5">
                      {[1, 2, 3].map((dot) => (
                        <span
                          key={dot}
                          className={`w-1.5 h-1.5 rounded-full ${
                            stage >= dot
                              ? stage === 3
                                ? 'bg-[#E9B85D]'
                                : 'bg-[#526B4D]'
                              : 'bg-[#A7A69B]/55'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= FLOATING HUD PANELS ================= */}

      {/* Left Floating Explorer Progress & Daily Errands Card */}
      <div className="hidden md:flex flex-col gap-3 absolute left-4 top-4 z-30 w-64 pointer-events-auto">
        <div className="parchment-panel rounded-lg p-3.5 text-[#493729]">
          <div className="flex items-center justify-between border-b border-[#9A7B4F]/40 pb-2 mb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#8C3333]" />
              {lang === 'zh' ? '三园探索进度' : 'Realm Exploration'}
            </span>
            <span className="text-xs font-bold text-[#526B4D]">
              {discoveredCount}/{BUILDINGS.length}
            </span>
          </div>

          <div className="w-full h-2.5 bg-[#CBB68E] rounded-full overflow-hidden mb-2 border border-[#9A7B4F]/50">
            <div
              className="h-full bg-gradient-to-r from-[#526B4D] to-[#C49A50] transition-all duration-500"
              style={{ width: `${(discoveredCount / BUILDINGS.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] mt-2">
            <div className="bg-[#E2CFA6]/70 rounded px-2 py-1.5 border border-[#9A7B4F]/30">
              <div className="text-[#6E5A49]">{lang === 'zh' ? '已驱散迷雾' : 'Discovered'}</div>
              <div className="font-bold text-sm text-[#493729]">{discoveredCount} 座地标</div>
            </div>
            <div className="bg-[#E2CFA6]/70 rounded px-2 py-1.5 border border-[#9A7B4F]/30">
              <div className="text-[#6E5A49]">{lang === 'zh' ? '繁荣圣殿' : 'Flourishing'}</div>
              <div className="font-bold text-sm text-[#8C5A16]">{stage3Count} 座满阶</div>
            </div>
          </div>
        </div>

        {/* Daily Quest Quick Widget */}
        <div className="parchment-panel rounded-lg p-3.5 text-[#493729]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold flex items-center gap-1.5">
              <Scroll className="w-3.5 h-3.5 text-[#96712F]" />
              {lang === 'zh' ? '今日推荐委托' : 'Daily Errands'}
            </span>
            <button
              type="button"
              onClick={() => setActivePage('quests')}
              className="text-[11px] text-[#8C3333] hover:underline font-semibold"
            >
              {lang === 'zh' ? '悬赏板 →' : 'Board →'}
            </button>
          </div>
          <div className="space-y-1.5">
            {dailyQuests.map((dq) => {
              const done = (questProgress[dq.id]?.completedCount || 0) > 0;
              return (
                <button
                  key={dq.id}
                  type="button"
                  onClick={() => setActiveDiscoverQuestId(dq.id)}
                  className="w-full text-left px-2.5 py-1.5 rounded bg-[#E4D1AA]/75 hover:bg-[#DEC594] border border-[#9A7B4F]/35 transition flex items-center justify-between gap-2"
                >
                  <span className="text-xs truncate font-medium">
                    {lang === 'zh' ? dq.title : dq.titleEn}
                  </span>
                  {done ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#526B4D] shrink-0" />
                  ) : (
                    <span className="text-[10px] font-bold text-[#8C5A16] shrink-0">
                      +{dq.expReward}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top-Right Map Zoom & Fog Controls */}
      <div className="absolute right-4 top-4 z-30 flex flex-col gap-2">
        <div className="parchment-panel rounded-lg p-1.5 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleZoom(0.18)}
            title={lang === 'zh' ? '放大地图' : 'Zoom In'}
            className="p-2 rounded hover:bg-[#D8C299] text-[#493729] transition"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(-0.18)}
            title={lang === 'zh' ? '缩小地图' : 'Zoom Out'}
            className="p-2 rounded hover:bg-[#D8C299] text-[#493729] transition"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={resetView}
            title={lang === 'zh' ? '复位视角' : 'Reset View'}
            className="p-2 rounded hover:bg-[#D8C299] text-[#493729] transition"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <div className="h-px bg-[#9A7B4F]/40 my-0.5" />
          <button
            type="button"
            onClick={toggleFog}
            title={lang === 'zh' ? '切换迷雾图层' : 'Toggle Fog Overlay'}
            className={`p-2 rounded transition ${
              settings.showFog
                ? 'bg-[#493729] text-[#E9D9B7]'
                : 'hover:bg-[#D8C299] text-[#493729]'
            }`}
          >
            {settings.showFog ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Bottom Legend Hint */}
      <div className="absolute left-4 bottom-3 z-20 pointer-events-none hidden sm:block">
        <div className="px-3 py-1.5 rounded-full bg-[#282B29]/85 border border-[#9A7B4F]/60 text-[#E9D9B7] text-xs flex items-center gap-3">
          <span>
            🧭{' '}
            {lang === 'zh'
              ? '点击任意建筑（含迷雾待探地标）即可答题点亮或进入详情 · 空白处拖拽平移'
              : 'Click any landmark (including fogged ones) to discover or inspect · Drag empty space to pan'}
          </span>
        </div>
      </div>

      {/* ================= BUILDING PREVIEW MODAL OVERLAY ================= */}
      <AnimatePresence>
        {previewBuilding && !activeDiscoverQuestId && (() => {
          const bp = buildingProgress[previewBuilding.id];
          const stage = bp?.currentStage ?? 0;
          const stageMeta = STAGE_BADGES[stage];
          const discoverQuest = QUESTS.find(
            (q) => q.buildingId === previewBuilding.id && q.category === 'discover'
          );

          return (
            <motion.div
              key={`overlay-${previewBuilding.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewBuilding(null)}
              onPointerDown={(e) => e.stopPropagation()}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
            >
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[440px] parchment-panel ornate-border rounded-2xl p-6 text-[#493729] relative shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setPreviewBuilding(null)}
                  className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#D8C299] hover:bg-[#C7AC7C] flex items-center justify-center text-sm font-bold transition"
                >
                  ✕
                </button>

                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 shrink-0 rounded-xl bg-[#DFCCA4] border border-[#9A7B4F]/60 flex items-center justify-center">
                    <BuildingArtwork
                      archetype={previewBuilding.archetype}
                      stage={stage}
                      size={94}
                      bannerColor={playerCollege.bannerColor}
                    />
                  </div>
                  <div className="min-w-0 pr-6">
                    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded mb-1 ${stageMeta.cls}`}>
                      {lang === 'zh' ? stageMeta.zh : stageMeta.en}
                    </span>
                    <h3 className="font-display font-bold text-xl leading-snug text-[#2C2017]">
                      {lang === 'zh' ? previewBuilding.nameZh : previewBuilding.name}
                    </h3>
                    <p className="text-xs text-[#6E5A49] font-medium mt-0.5">
                      📍 {lang === 'zh' ? previewBuilding.campusRealName.zh : previewBuilding.campusRealName.en}
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-[#493729]/90">
                  {stage === 0
                    ? lang === 'zh'
                      ? '浓重迷雾笼罩着这座校园地标。点击下方「开始探索」完成一道校园识别问答，即可驱散迷雾、揭晓它的真容与校史故事！'
                      : 'Mist shrouds this landmark. Click "Start Discovery" below to answer a quick campus riddle and dispel the fog!'
                    : lang === 'zh'
                    ? previewBuilding.description
                    : previewBuilding.descriptionEn}
                </p>

                {/* Stage Progress Bar */}
                <div className="mt-3.5 pt-2.5 border-t border-[#9A7B4F]/35 flex items-center justify-between text-xs text-[#6E5A49]">
                  <span>
                    {lang === 'zh' ? '体验任务' : 'Experiences'}:{' '}
                    <strong className="text-[#493729]">
                      {bp?.completedExperienceCount || 0}/{previewBuilding.growthRequirements.experienceRequired}
                    </strong>
                  </span>
                  <span>
                    {lang === 'zh' ? '秘密/共建' : 'Secrets/Guides'}:{' '}
                    <strong className="text-[#493729]">
                      {(bp?.completedSecretCount || 0) + (bp?.completedCommunityCount || 0)}/
                      {buildingProgress[previewBuilding.id] ? previewBuilding.growthRequirements.secretRequired : 1}
                    </strong>
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex gap-2.5">
                  {stage === 0 && discoverQuest ? (
                    <button
                      type="button"
                      onClick={() => setActiveDiscoverQuestId(discoverQuest.id)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#8C3333] to-[#6E2323] hover:brightness-110 text-[#FFF8E7] font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-1.5 transition"
                    >
                      <Sparkles className="w-4 h-4 text-[#E9B85D]" />
                      {lang === 'zh' ? '开始探索 · Start Discovery' : 'Start Discovery (+30 EXP)'}
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => {
                      const targetId = previewBuilding.id;
                      setPreviewBuilding(null);
                      openBuildingDetail(targetId);
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#493729] hover:bg-[#36281D] text-[#F3E6C8] font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-1 transition"
                  >
                    <span>{lang === 'zh' ? '进入建筑详情' : 'Location Detail'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {activeDiscoverQuestId && (
        <QuestModal
          questId={activeDiscoverQuestId}
          onClose={() => setActiveDiscoverQuestId(null)}
        />
      )}
    </div>
  );
};
