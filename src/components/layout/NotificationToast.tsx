import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Castle, Flag, Sparkles, Star, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';

export const NotificationToast: React.FC = () => {
  const { notifications, lang, dismissNotification } = useGame();

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2.5 w-80 max-w-[calc(100vw-2rem)] pointer-events-none">
      <AnimatePresence>
        {notifications.map((notif) => {
          const isSpecial =
            notif.type === 'stage_up' ||
            notif.type === 'achievement' ||
            notif.type === 'level_up' ||
            notif.type === 'guild';

          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 40, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.9 }}
              className={`pointer-events-auto rounded-xl p-3.5 border-2 shadow-2xl flex items-start gap-3 ${
                isSpecial
                  ? 'bg-gradient-to-r from-[#36281C] via-[#493729] to-[#2E2218] border-[#E9B85D] text-[#FFF8E7]'
                  : 'parchment-panel border-[#9A7B4F] text-[#2C2017]'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {notif.type === 'stage_up' && <Castle className="w-5 h-5 text-[#E9B85D]" />}
                {notif.type === 'achievement' && <Award className="w-5 h-5 text-[#FCE08B]" />}
                {notif.type === 'level_up' && <Star className="w-5 h-5 text-[#FCE08B] fill-current" />}
                {notif.type === 'guild' && <Flag className="w-5 h-5 text-[#E9B85D]" />}
                {(notif.type === 'exp' || notif.type === 'secret') && (
                  <Sparkles className="w-5 h-5 text-[#C49A50]" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold leading-snug">
                  {lang === 'zh' ? notif.title.zh : notif.title.en}
                </div>
                <div className="text-[11px] opacity-85 mt-0.5 leading-snug">
                  {lang === 'zh' ? notif.subtitle.zh : notif.subtitle.en}
                </div>
              </div>

              <button
                type="button"
                onClick={() => dismissNotification(notif.id)}
                className="opacity-60 hover:opacity-100 transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
