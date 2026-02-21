import { useState } from 'react';
import GoldHeader from '@/components/GoldHeader';
import MainMenu from '@/components/MainMenu';
import SettingsScreen from '@/components/SettingsScreen';
import ArmoryScreen from '@/components/ArmoryScreen';

const Index = () => {
  const [screen, setScreen] = useState('menu');

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-background bg-noise">
      <GoldHeader />
      {screen === 'menu' && <MainMenu onNavigate={setScreen} />}
      {screen === 'settings' && <SettingsScreen onBack={() => setScreen('menu')} />}
      {screen === 'armory' && <ArmoryScreen onBack={() => setScreen('menu')} />}
      {screen === 'play' && (
        <div className="flex-1 flex flex-col items-center justify-center px-8 animate-slide-up">
          <p className="font-display text-2xl uppercase tracking-widest text-primary text-shadow-blood animate-pulse-blood">
            Loading...
          </p>
          <p className="mt-4 text-sm text-muted-foreground">The dead are waiting</p>
          <button
            onClick={() => setScreen('menu')}
            className="mt-8 font-display text-sm uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Menu
          </button>
        </div>
      )}
    </div>
  );
};

export default Index;
