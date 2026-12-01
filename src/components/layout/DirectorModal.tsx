import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clapperboard,
  Download,
  RotateCcw,
  Sparkles,
  Upload,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useGame } from '../../context/GameContext';

interface DirectorModalProps {
  onClose: () => void;
}

export const DirectorModal: React.FC<DirectorModalProps> = ({ onClose }) => {
  const {
    lang,
    applyDemoPreset,
    handleResetDemo,
    handleExportSave,
    handleImportSave,
  } = useGame();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const onDownloadJson = () => {
    const json = handleExportSave();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `campus-chronicles-save-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedbackMsg(
      lang === 'zh' ? '✓ 存档已导出为 JSON 文件！' : '✓ Save exported as JSON!'
    );
  };

  const onUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = handleImportSave(String(reader.result || ''));
      if (res.ok) {
        setFeedbackMsg(lang === 'zh' ? '✓ 存档成功导入并恢复！' : '✓ Save file imported!');
        setTimeout(onClose, 900);
      } else {
        setFeedbackMsg(
          lang === 'zh'
            ? `导入失败：${res.error || '文件格式有误'}`
            : `Import failed: ${res.error}`
        );
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto parchment-panel ornate-border rounded-2xl p-6 text-[#2C2017] relative space-y-5"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#D8C299] flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#8C3333] flex items-center gap-1.5">
            <Clapperboard className="w-4 h-4" />
            COMPETITION DEMO & SAVE CONSOLE
          </div>
          <h2 className="font-display text-2xl font-bold mt-0.5">
            {lang === 'zh' ? '比赛路演导演台 & 存档管理' : 'Demo Director & Save Manager'}
          </h2>
          <p className="text-xs text-[#6E5A49] mt-1">
            {lang === 'zh'
              ? '专为 2～3 分钟 Vibe Coding 现场路演打造：一键切换不同探索阶段，或验证 JSON 存档导入导出与零 API 重置。'
              : 'Built for 2–3 min live Vibe Coding demos: switch progression stages instantly or export/import JSON saves.'}
          </p>
        </div>

        {/* 3 Demo Presets */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#493729]">
            🎬 {lang === 'zh' ? '一键载入演示存档（Demo Seeds）' : '1-Click Demo Progression Seeds'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => {
                applyDemoPreset('fresh');
                onClose();
              }}
              className="p-3.5 rounded-xl bg-[#EFE1C2] hover:bg-[#E3CE9E] border border-[#9A7B4F] text-left space-y-1 transition"
            >
              <div className="text-xs font-bold text-[#2C2017]">
                🌫️ {lang === 'zh' ? 'Scene 1: 迷雾开局' : 'Scene 1: Fresh Mist'}
              </div>
              <p className="text-[11px] text-[#6E5A49]">
                {lang === 'zh'
                  ? '全图 Stage 0 迷雾覆盖，适合演示首次点击大图驱散迷雾。'
                  : 'All 10 landmarks veiled in fog. Ideal for live Scene 1–2 discovery.'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                applyDemoPreset('midgame');
                onClose();
              }}
              className="p-3.5 rounded-xl bg-[#EFE1C2] hover:bg-[#E3CE9E] border-2 border-[#526B4D] text-left space-y-1 transition"
            >
              <div className="text-xs font-bold text-[#365331]">
                🕯️ {lang === 'zh' ? 'Scene 3-5: 探索中期' : 'Scene 3-5: Mid-Journey'}
              </div>
              <p className="text-[11px] text-[#6E5A49]">
                {lang === 'zh'
                  ? '6 座地标苏醒（含大图满阶），书院进度 48/50 差一步即可触发庆典！'
                  : '6 landmarks awakened, Guild Quest at 48/50 ready to pop live!'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                applyDemoPreset('legend');
                onClose();
              }}
              className="p-3.5 rounded-xl bg-gradient-to-br from-[#F7E7C4] to-[#E5C98B] hover:brightness-105 border-2 border-[#C49A50] text-left space-y-1 transition"
            >
              <div className="text-xs font-bold text-[#6E4912] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                {lang === 'zh' ? 'Scene 6: 毕业全盛' : 'Scene 6: Full Legend'}
              </div>
              <p className="text-[11px] text-[#5C442C]">
                {lang === 'zh'
                  ? '十大奇幻地标全部繁荣盛放 + 16 枚勋章全满，完美收尾展示编年史！'
                  : 'All 10 landmarks at Stage 3 + all 16 badges unlocked for the grand finale!'}
              </p>
            </button>
          </div>
        </div>

        {/* Save Export / Import / Reset */}
        <div className="p-4 rounded-xl bg-[#EFE1C2] border border-[#9A7B4F] space-y-3">
          <div className="text-xs font-bold text-[#493729]">
            💾 {lang === 'zh' ? '本地持久化数据管理（LocalStorage JSON）' : 'LocalStorage Save File Management'}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onDownloadJson}
              className="px-4 py-2 rounded-lg bg-[#493729] hover:bg-[#33251A] text-[#FFF8E7] text-xs font-bold flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-[#E9B85D]" />
              {lang === 'zh' ? '导出存档 Export JSON' : 'Export Save JSON'}
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 rounded-lg bg-[#526B4D] hover:brightness-110 text-[#FFF8E7] text-xs font-bold flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" />
              {lang === 'zh' ? '导入存档 Import JSON' : 'Import Save JSON'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={onUploadFile}
              className="hidden"
            />

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-4 py-2 rounded-lg bg-[#8C3333]/15 hover:bg-[#8C3333]/25 border border-[#8C3333] text-[#8C3333] text-xs font-bold flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {lang === 'zh' ? '重置进度 Reset Demo' : 'Reset Demo'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  handleResetDemo();
                  onClose();
                }}
                className="px-4 py-2 rounded-lg bg-[#8C3333] text-[#FFF8E7] text-xs font-bold"
              >
                {lang === 'zh' ? '确认彻底清空并返回建角？' : 'Confirm Full Reset?'}
              </button>
            )}
          </div>

          {feedbackMsg && (
            <div className="text-xs font-bold text-[#365331] flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>{feedbackMsg}</span>
            </div>
          )}
        </div>

        {/* 2-Min Competition Pitch Script Cheat-Sheet */}
        <div className="p-3.5 rounded-xl bg-[#282B29] text-[#E9D9B7] text-xs space-y-1.5">
          <div className="font-bold text-[#E9B85D]">
            ⏱️ {lang === 'zh' ? '2 分钟最佳比赛演示节奏提示：' : '2-Min Pitch Flow Cheat-Sheet:'}
          </div>
          <ol className="list-decimal list-inside space-y-1 text-[11px] opacity-90">
            <li>
              {lang === 'zh'
                ? '【迷雾开局】点击「大学图书馆」完成识别问答 → 迷雾消散升级 Stage 1'
                : '[Fresh Mist] Click Grand Library → Solve Quiz → Dispel Fog to Stage 1'}
            </li>
            <li>
              {lang === 'zh'
                ? '【点亮灯火】进入大图详情开启 45 分钟自习 → 点击「⚡路演快进」→ 窗户亮起升级 Stage 2'
                : '[Inhabit] Start 45-min Study → Click "Demo Fast-Forward" → Windows glow at Stage 2'}
            </li>
            <li>
              {lang === 'zh'
                ? '【秘密与书院】解开五楼静音席秘闻晋升 Stage 3 → 切「中期存档」完成一单触发书院庆典'
                : '[Secrets & Guild] Solve 5F Secret for Stage 3 → Trigger Guild 50/50 Celebration'}
            </li>
            <li>
              {lang === 'zh'
                ? '【情感收尾】一键切「毕业全盛存档」→ 打开编年史生成纪念报告卡，回望全亮校园！'
                : '[Finale] Switch to "Full Legend" → Show Chronicle Poster & fully awakened campus!'}
            </li>
          </ol>
        </div>
      </motion.div>
    </div>
  );
};
