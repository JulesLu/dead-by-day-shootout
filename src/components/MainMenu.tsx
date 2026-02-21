import MenuButton from '@/components/MenuButton';

interface MainMenuProps {
  onNavigate: (screen: string) => void;
}

const MainMenu = ({ onNavigate }: MainMenuProps) => {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-8 animate-slide-up">
      <div className="mb-12 text-center">
        <h1 className="font-display text-6xl font-bold uppercase tracking-[0.15em] text-primary text-shadow-blood animate-flicker">
          Dead Rails
        </h1>
        <p className="mt-2 font-body text-sm tracking-[0.3em] uppercase text-muted-foreground">
          No Mercy. No Stops.
        </p>
        <div className="mt-4 h-px w-48 mx-auto bg-gradient-to-r from-transparent via-blood to-transparent" />
      </div>

      <div className="w-full max-w-xs space-y-4">
        <MenuButton variant="primary" onClick={() => onNavigate('play')}>
          ▶ Play
        </MenuButton>
        <MenuButton onClick={() => onNavigate('armory')}>
          🔧 Armory
        </MenuButton>
        <MenuButton onClick={() => onNavigate('settings')}>
          ⚙ Settings
        </MenuButton>
      </div>

      <div className="mt-16 text-center">
        <p className="text-xs text-muted-foreground/50 tracking-widest uppercase">
          Survive the line
        </p>
      </div>
    </div>
  );
};

export default MainMenu;
