import { useGameStore } from '@/store/gameStore';

const GoldHeader = () => {
  const gold = useGameStore((s) => s.gold);

  return (
    <div className="flex items-center justify-between px-4 py-3 metal-surface border-b border-metal-light">
      <div className="font-display text-lg tracking-widest uppercase text-muted-foreground">
        Dead by Day
      </div>
      <div className="flex items-center gap-2 bg-background/50 px-3 py-1 rounded border border-metal-light">
        <span className="text-lg">🪙</span>
        <span className="font-display text-xl font-bold text-gold text-shadow-gold">
          {gold.toLocaleString()}
        </span>
      </div>
    </div>
  );
};

export default GoldHeader;
