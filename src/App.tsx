import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { AppLayout } from './components/layout/AppLayout';
import { NotificationToast } from './components/layout/NotificationToast';
import { OnboardingModal } from './components/onboarding/OnboardingModal';
import { WorldMap } from './pages/WorldMap';
import { LocationDetail } from './pages/LocationDetail';
import { QuestBoard } from './pages/QuestBoard';
import { AchievementHall } from './pages/AchievementHall';
import { GuildHall } from './pages/GuildHall';
import { MyChronicle } from './pages/MyChronicle';
import { AboutPage } from './pages/AboutPage';

const GameScreenRouter: React.FC = () => {
  const { player, activePage, selectedBuildingId } = useGame();

  return (
    <>
      {!player && <OnboardingModal />}
      <AppLayout>
        {selectedBuildingId ? (
          <LocationDetail />
        ) : activePage === 'map' ? (
          <WorldMap />
        ) : activePage === 'quests' ? (
          <QuestBoard />
        ) : activePage === 'achievements' ? (
          <AchievementHall />
        ) : activePage === 'guild' ? (
          <GuildHall />
        ) : activePage === 'about' ? (
          <AboutPage />
        ) : (
          <MyChronicle />
        )}
      </AppLayout>
      <NotificationToast />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <GameProvider>
      <GameScreenRouter />
    </GameProvider>
  );
};

export default App;
