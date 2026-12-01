import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  FastForward,
  HelpCircle,
  Pause,
  Play,
  Send,
  Sparkles,
  X,
  AlertCircle,
} from 'lucide-react';
import { BUILDINGS } from '../../data/buildings';
import { QUESTS } from '../../data/quests';
import { QUIZ_QUESTIONS } from '../../data/quizzes';
import { useGame } from '../../context/GameContext';
import { CampusSecret } from '../../types';
import { checkQuestAvailability } from '../../services/questService';

interface QuestModalProps {
  questId: string;
  onClose: () => void;
}

export const QuestModal: React.FC<QuestModalProps> = ({ questId, onClose }) => {
  const {
    questProgress,
    buildingProgress,
    lang,
    startQuest,
    completeQuest,
  } = useGame();

  const quest = QUESTS.find((q) => q.id === questId);
  const building = quest?.buildingId
    ? BUILDINGS.find((b) => b.id === quest.buildingId)
    : undefined;

  const availability = quest
    ? checkQuestAvailability(quest, questProgress, buildingProgress)
    : { status: 'locked' as const };

  // Quiz / Secret Choice state
  const quiz = quest?.requirements?.questionId
    ? QUIZ_QUESTIONS[quest.requirements.questionId]
    : undefined;
  const secretChoices = quest?.requirements?.secretChoices;

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [quizVerified, setQuizVerified] = useState(false);

  // Timer state
  const initialSeconds = (quest?.requirements?.durationMinutes || 25) * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerFinished, setTimerFinished] = useState(false);

  // Reflection / Community submission state
  const [userNote, setUserNote] = useState('');
  const [commTitle, setCommTitle] = useState('');
  const [commClue, setCommClue] = useState('');
  const [commDesc, setCommDesc] = useState('');
  const [commCategory, setCommCategory] = useState<CampusSecret['category']>('study');

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setTimerRunning(false);
          setTimerFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  if (!quest) return null;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleVerifyAnswer = () => {
    if (quiz) {
      const opt = quiz.options.find((o) => o.id === selectedOption);
      if (!opt) return;
      if (opt.isCorrect) {
        setQuizError(null);
        setQuizVerified(true);
      } else {
        setQuizError(
          lang === 'zh'
            ? '答案似乎不太对，再仔细回想一下校园日常线索吧！'
            : 'Not quite right — ponder the campus clue and try again!'
        );
      }
    } else if (secretChoices) {
      const opt = secretChoices.find((o) => o.id === selectedOption);
      if (!opt) return;
      if (opt.isCorrect) {
        setQuizError(null);
        setQuizVerified(true);
      } else {
        setQuizError(
          lang === 'zh'
            ? '这处方位似乎并非秘闻所指，请重新研读线索！'
            : 'That spot does not match the clue — read carefully and retry!'
        );
      }
    }
  };

  const handleFinalComplete = () => {
    if (quest.completionType === 'submission') {
      if (!commTitle.trim() || !commDesc.trim()) {
        setQuizError(
          lang === 'zh'
            ? '请填写攻略标题与具体经验内容后再提交'
            : 'Please enter a title and guide content before submitting'
        );
        return;
      }
      completeQuest(quest.id, {
        userNote: commDesc.trim(),
        communitySubmission: {
          title: commTitle.trim(),
          clue: commClue.trim() || (lang === 'zh' ? '探索者亲测推荐' : 'Explorer Verified Tip'),
          description: commDesc.trim(),
          category: commCategory,
        },
      });
      onClose();
      return;
    }

    completeQuest(quest.id, {
      userNote: userNote.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto parchment-panel ornate-border rounded-xl p-6 text-[#493729] relative"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#D8C299] hover:bg-[#C4AB7E] flex items-center justify-center text-[#493729] transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Tag */}
        <div className="flex flex-wrap items-center gap-2 mb-2 pr-8">
          <span className="px-2.5 py-0.5 rounded bg-[#493729] text-[#F3E6C8] text-[11px] font-bold uppercase tracking-wider">
            {quest.category.toUpperCase()}
          </span>
          <span className="px-2.5 py-0.5 rounded bg-[#C49A50]/25 border border-[#C49A50] text-[#7A5413] text-[11px] font-bold">
            +{quest.expReward} EXP
          </span>
          {building && (
            <span className="text-xs text-[#6E5A49] font-medium">
              📍 {lang === 'zh' ? building.nameZh : building.name}
            </span>
          )}
        </div>

        <h2 className="font-display text-xl font-bold text-[#2C2017] mb-2">
          {lang === 'zh' ? quest.title : quest.titleEn}
        </h2>
        <p className="text-sm text-[#493729]/90 leading-relaxed mb-4">
          {lang === 'zh' ? quest.description : quest.descriptionEn}
        </p>

        {/* Locked or Already Completed State */}
        {availability.status === 'locked' && (
          <div className="p-4 rounded-lg bg-[#D8C39A] border border-[#9A7B4F] text-sm flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-[#8C3333] shrink-0" />
            <span>
              {lang === 'zh'
                ? availability.lockReasonZh || '尚未满足前置解锁条件'
                : availability.lockReasonEn || 'Prerequisite conditions not met yet'}
            </span>
          </div>
        )}

        {availability.status === 'completed' && (
          <div className="p-4 rounded-lg bg-[#526B4D]/15 border border-[#526B4D] text-[#3A4D36] text-sm flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <div>
              <div className="font-bold">
                {lang === 'zh' ? '此项委托已圆满达成！' : 'Quest Already Completed!'}
              </div>
              {questProgress[quest.id]?.userNote && (
                <div className="text-xs mt-1 italic opacity-90">
                  “{questProgress[quest.id]?.userNote}”
                </div>
              )}
            </div>
          </div>
        )}

        {/* Active / Available Interactive Flows */}
        {(availability.status === 'available' || availability.status === 'in_progress') && (
          <div className="space-y-4">
            {/* FLOW A: QUIZ (Discover or Secret Riddle) */}
            {quest.completionType === 'quiz' && (
              <div className="p-4 rounded-lg bg-[#EFE1C2] border border-[#9A7B4F]/60 space-y-3">
                <div className="text-xs font-bold text-[#8C3333] uppercase tracking-wider flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" />
                  {quest.category === 'secret'
                    ? lang === 'zh'
                      ? '隐藏秘闻线索解谜'
                      : 'Campus Secret Clue'
                    : lang === 'zh'
                    ? '地点识别问答 · Location Recognition'
                    : 'Location Recognition Riddle'}
                </div>

                <p className="text-sm font-semibold text-[#2C2017] leading-relaxed">
                  {quiz
                    ? lang === 'zh'
                      ? quiz.prompt.zh
                      : quiz.prompt.en
                    : quest.requirements?.secretClue
                    ? lang === 'zh'
                      ? quest.requirements.secretClue.zh
                      : quest.requirements.secretClue.en
                    : ''}
                </p>

                <div className="space-y-2">
                  {(quiz ? quiz.options : secretChoices || []).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={quizVerified}
                      onClick={() => {
                        setSelectedOption(opt.id);
                        setQuizError(null);
                      }}
                      className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition flex items-center gap-2.5 ${
                        selectedOption === opt.id
                          ? 'bg-[#493729] text-[#FFF8E7] border-[#2C2017] font-semibold'
                          : 'bg-[#F8EED8] hover:bg-[#E7D4AE] text-[#493729] border-[#B99B6B]'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs shrink-0 uppercase">
                        {opt.id}
                      </span>
                      <span>{lang === 'zh' ? opt.text.zh : opt.text.en}</span>
                    </button>
                  ))}
                </div>

                {quizError && (
                  <p className="text-xs text-[#9E2A2B] font-semibold">{quizError}</p>
                )}

                {!quizVerified ? (
                  <button
                    type="button"
                    disabled={!selectedOption}
                    onClick={handleVerifyAnswer}
                    className="w-full py-2.5 rounded-lg bg-[#8C3333] disabled:opacity-45 hover:brightness-110 text-[#FFF8E7] font-bold text-sm transition"
                  >
                    {lang === 'zh' ? '验证答案 · Verify Answer' : 'Verify Answer'}
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3 pt-2 border-t border-[#9A7B4F]/40"
                  >
                    <div className="p-3 rounded bg-[#526B4D]/15 border border-[#526B4D] text-xs text-[#2F442B] leading-relaxed">
                      ✨{' '}
                      {quiz
                        ? lang === 'zh'
                          ? quiz.explanation.zh
                          : quiz.explanation.en
                        : lang === 'zh'
                        ? '线索破解成功！你发现了隐藏在校园日常里的独特秘境。'
                        : 'Riddle solved! You uncovered a hidden campus gem.'}
                    </div>
                    <button
                      type="button"
                      onClick={handleFinalComplete}
                      className="w-full py-3 rounded-lg bg-gradient-to-r from-[#526B4D] to-[#3E563A] hover:brightness-110 text-[#FFF8E7] font-bold text-sm shadow-md flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-[#E9B85D]" />
                      {quest.category === 'discover'
                        ? lang === 'zh'
                          ? '确认发现并驱散迷雾 · Confirm Discovery'
                          : 'Confirm Discovery & Dispel Fog'
                        : lang === 'zh'
                        ? '揭晓秘闻并领取徽印 · Claim Secret Reward'
                        : 'Claim Secret Reward'}
                    </button>
                  </motion.div>
                )}
              </div>
            )}

            {/* FLOW B: TIMER (Experience Study / Walk / Sport + Demo Fast-Forward!) */}
            {quest.completionType === 'timer' && (
              <div className="p-4 rounded-lg bg-[#EFE1C2] border border-[#9A7B4F]/60 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#6E5A49] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#8C5A16]" />
                    {lang === 'zh' ? '个人专注体验沙漏' : 'Personal Experience Hourglass'}
                  </span>
                  <span className="text-[11px] text-[#6E5A49]">
                    {lang === 'zh' ? '仅作个人体验记录，无需 GPS 定位' : 'Personal log only · No GPS required'}
                  </span>
                </div>

                <div className="text-center py-3 rounded-lg bg-[#282B29] text-[#F3E6C8] border-2 border-[#C49A50]">
                  <div className="font-mono text-4xl font-bold tracking-widest text-[#E9B85D]">
                    {formatTime(secondsLeft)}
                  </div>
                  <div className="text-[11px] text-[#E9D9B7]/75 mt-1">
                    {timerFinished
                      ? lang === 'zh'
                        ? '🎉 计时圆满完成！请写下简短体验感受'
                        : '🎉 Session complete! Add a quick note below'
                      : timerRunning
                      ? lang === 'zh'
                        ? '正在沉浸体验校园时光…'
                        : 'Immersing in campus life...'
                      : lang === 'zh'
                      ? `目标时长：${quest.requirements?.durationMinutes || 25} 分钟`
                      : `Target duration: ${quest.requirements?.durationMinutes || 25} mins`}
                  </div>
                </div>

                {!timerFinished && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        startQuest(quest.id);
                        setTimerRunning((r) => !r);
                      }}
                      className="flex-1 py-2.5 px-3 rounded-lg bg-[#493729] hover:bg-[#38291E] text-[#FFF8E7] font-bold text-xs flex items-center justify-center gap-1.5"
                    >
                      {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      {timerRunning
                        ? lang === 'zh'
                          ? '暂停计时'
                          : 'Pause'
                        : lang === 'zh'
                        ? '开始计时 · Start Quest'
                        : 'Start Quest Timer'}
                    </button>

                    {/* Competition Live Demo Fast-Forward Button! */}
                    <button
                      type="button"
                      onClick={() => {
                        startQuest(quest.id);
                        setTimerRunning(false);
                        setSecondsLeft(0);
                        setTimerFinished(true);
                      }}
                      className="py-2.5 px-3.5 rounded-lg bg-[#C49A50]/30 hover:bg-[#C49A50]/50 border border-[#96712F] text-[#493729] font-bold text-xs flex items-center gap-1.5 transition"
                      title="比赛路演演示专用：跳过漫长等待直接完成体验计时"
                    >
                      <FastForward className="w-4 h-4 text-[#8C3333]" />
                      {lang === 'zh' ? '⚡ 路演快进体验' : '⚡ Demo Fast-Forward'}
                    </button>
                  </div>
                )}

                {timerFinished && (
                  <div className="space-y-3 pt-2 border-t border-[#9A7B4F]/40">
                    <label className="block text-xs font-bold text-[#493729]">
                      {lang === 'zh'
                        ? '✍️ 记录此刻的体验心得（将载入个人编年史）：'
                        : '✍️ Log a brief reflection for your Chronicle:'}
                    </label>
                    <textarea
                      rows={2}
                      value={userNote}
                      onChange={(e) => setUserNote(e.target.value)}
                      placeholder={
                        lang === 'zh'
                          ? '例如：在大图五楼靠窗位高效读完了两章论文，窗外山景很治愈！'
                          : 'e.g., Finished two chapters by the 5F north window overlooking green hills!'
                      }
                      className="w-full rounded-lg p-2.5 text-xs bg-[#FAF3E3] border border-[#B99B6B] focus:outline-none focus:border-[#493729]"
                    />
                    <button
                      type="button"
                      onClick={handleFinalComplete}
                      className="w-full py-3 rounded-lg bg-gradient-to-r from-[#526B4D] to-[#3E563A] text-[#FFF8E7] font-bold text-sm shadow-md flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E9B85D]" />
                      {lang === 'zh' ? '完成任务并唤醒建筑 · Complete Quest' : 'Complete Quest'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* FLOW C: MANUAL / SOCIAL GROUP QUEST */}
            {(quest.completionType === 'manual' || quest.completionType === 'group') && (
              <div className="p-4 rounded-lg bg-[#EFE1C2] border border-[#9A7B4F]/60 space-y-3">
                {quest.category === 'social' && (
                  <div className="text-[11px] px-2.5 py-1.5 rounded bg-[#C49A50]/20 border border-[#C49A50]/50 text-[#5C4114]">
                    🤝{' '}
                    {lang === 'zh'
                      ? '单机演示模式说明：记录你与跨书院/跨专业伙伴的线下交流瞬间即可完成任务。'
                      : 'Demo Mode: Log your real-life campus interaction with peers to complete this quest.'}
                  </div>
                )}

                <label className="block text-xs font-bold text-[#493729]">
                  {lang === 'zh'
                    ? '✍️ 留下一句探索手记（选填，将载入编年史）：'
                    : '✍️ Explorer’s Note (optional, saved to Chronicle):'}
                </label>
                <textarea
                  rows={2}
                  value={userNote}
                  onChange={(e) => setUserNote(e.target.value)}
                  placeholder={
                    lang === 'zh'
                      ? '写下你在这一站的见闻、尝试的新菜品或同伴寄语…'
                      : 'Jot down what you saw, tasted, or shared with friends...'
                  }
                  className="w-full rounded-lg p-2.5 text-xs bg-[#FAF3E3] border border-[#B99B6B] focus:outline-none focus:border-[#493729]"
                />
                <button
                  type="button"
                  onClick={handleFinalComplete}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-[#526B4D] to-[#3E563A] hover:brightness-110 text-[#FFF8E7] font-bold text-sm shadow-md flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#E9B85D]" />
                  {lang === 'zh' ? '确认达成委托 · Complete Quest' : 'Complete Quest'}
                </button>
              </div>
            )}

            {/* FLOW D: COMMUNITY GUIDE SUBMISSION */}
            {quest.completionType === 'submission' && (
              <div className="p-4 rounded-lg bg-[#EFE1C2] border border-[#9A7B4F]/60 space-y-3">
                <div className="text-xs font-bold text-[#8C3333]">
                  📜 {lang === 'zh' ? '撰写校园共建攻略（保存在本地社区卷宗）' : 'Publish Local Campus Guide'}
                </div>

                <div>
                  <label className="block text-[11px] font-bold mb-1">
                    {lang === 'zh' ? '攻略标题 *' : 'Guide Title *'}
                  </label>
                  <input
                    type="text"
                    value={commTitle}
                    onChange={(e) => setCommTitle(e.target.value)}
                    placeholder={
                      lang === 'zh'
                        ? '例：大图四楼西侧插座最密集的黄金长桌'
                        : 'e.g., Best power-outlet study table on 4F West'
                    }
                    className="w-full rounded p-2 text-xs bg-[#FAF3E3] border border-[#B99B6B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold mb-1">
                      {lang === 'zh' ? '分类标签' : 'Category'}
                    </label>
                    <select
                      value={commCategory}
                      onChange={(e) => setCommCategory(e.target.value as CampusSecret['category'])}
                      className="w-full rounded p-2 text-xs bg-[#FAF3E3] border border-[#B99B6B]"
                    >
                      <option value="study">{lang === 'zh' ? '自习攻略 Study' : 'Study'}</option>
                      <option value="food">{lang === 'zh' ? '隐藏美食 Food' : 'Food'}</option>
                      <option value="facility">{lang === 'zh' ? '设施技巧 Facility' : 'Facility'}</option>
                      <option value="scenery">{lang === 'zh' ? '绝美风景 Scenery' : 'Scenery'}</option>
                      <option value="history">{lang === 'zh' ? '书院故事 Lore' : 'History & Lore'}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold mb-1">
                      {lang === 'zh' ? '一句话寻路线索' : 'Short Clue'}
                    </label>
                    <input
                      type="text"
                      value={commClue}
                      onChange={(e) => setCommClue(e.target.value)}
                      placeholder={lang === 'zh' ? '例：出电梯右转靠窗处' : 'e.g., Turn right past the lift'}
                      className="w-full rounded p-2 text-xs bg-[#FAF3E3] border border-[#B99B6B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold mb-1">
                    {lang === 'zh' ? '详细经验分享（请勿包含个人隐私信息）*' : 'Detailed Tip (no private info) *'}
                  </label>
                  <textarea
                    rows={3}
                    value={commDesc}
                    onChange={(e) => setCommDesc(e.target.value)}
                    placeholder={
                      lang === 'zh'
                        ? '分享你的选座秘籍、隐藏点单搭配或观景时间建议…'
                        : 'Share your practical advice for fellow CUHK-SZ explorers...'
                    }
                    className="w-full rounded p-2 text-xs bg-[#FAF3E3] border border-[#B99B6B]"
                  />
                </div>

                {quizError && <p className="text-xs text-[#9E2A2B] font-semibold">{quizError}</p>}

                <button
                  type="button"
                  onClick={handleFinalComplete}
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#8C3333] to-[#6D2424] text-[#FFF8E7] font-bold text-sm flex items-center justify-center gap-2 shadow-md"
                >
                  <Send className="w-4 h-4 text-[#E9B85D]" />
                  {lang === 'zh' ? '镌刻至校园卷宗 · Publish & Claim EXP' : 'Publish & Claim EXP'}
                </button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};
