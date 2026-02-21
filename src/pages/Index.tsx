import { useState } from 'react';
import GoldHeader from '@/components/GoldHeader';
import MainMenu from '@/components/MainMenu';
import SettingsScreen from '@/components/SettingsScreen';
import ArmoryScreen from '@/components/ArmoryScreen';
import BulletHoles from '@/components/BulletHoles';

const Index = () => {
  const [screen, setScreen] = useState('menu');

  return (
    <div className="relative flex flex-col min-h-screen max-w-md mx-auto bg-background overflow-hidden">
      {/* Vignette + noise overlay */}
      <div className="absolute inset-0 bg-vignette pointer-events-none z-10" />
      <div className="absolute inset-0 bg-noise pointer-events-none z-10" />

      {/* Bullet holes scattered across */}
      <BulletHoles />

      {/* Blood drip accents at top */}
      <div className="absolute top-0 left-[20%] w-[2px] h-0 bg-blood-dark opacity-40" style={{ animation: 'drip 4s ease-in infinite 1s' }} />
      <div className="absolute top-0 left-[65%] w-[1.5px] h-0 bg-blood-dark opacity-30" style={{ animation: 'drip 5s ease-in infinite 2.5s' }} />
      <div className="absolute top-0 left-[80%] w-[2px] h-0 bg-blood-dark opacity-35" style={{ animation: 'drip 3.5s ease-in infinite 0.5s' }} />

      {/* Content */}
      <div className="relative z-20 flex flex-col min-h-screen">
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
    </div>
  );
};

export default Index;
