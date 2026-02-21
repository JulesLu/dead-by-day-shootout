import { useGameStore, type Weapon, type WeaponId } from '@/store/gameStore';

interface ArmoryScreenProps {
  onBack: () => void;
}

const WeaponCard = ({
  weapon,
  gold,
  onUpgrade,
}: {
  weapon: Weapon;
  gold: number;
  onUpgrade: (id: WeaponId) => void;
}) => {
  const isMaxLevel = weapon.level >= weapon.maxLevel;
  const cost = isMaxLevel ? 0 : weapon.upgradeCosts[weapon.level];
  const canAfford = gold >= cost;

  return (
    <div className="metal-surface rounded p-4 scratched-overlay border border-metal-light">
      <div className="flex items-start gap-3">
        <div className="text-3xl w-12 h-12 flex items-center justify-center bg-background/50 rounded border border-metal-light">
          {weapon.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-base font-bold uppercase tracking-wider text-foreground">
            {weapon.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">{weapon.description}</p>

          {/* Level indicator */}
          <div className="flex items-center gap-1 mt-2">
            <span className="font-display text-[10px] uppercase tracking-wider text-muted-foreground mr-1">
              LVL
            </span>
            {Array.from({ length: weapon.maxLevel }).map((_, i) => (
              <div
                key={i}
                className={`w-5 h-2 rounded-sm transition-colors ${
                  i < weapon.level
                    ? 'bg-primary glow-red'
                    : 'bg-metal-light'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Upgrade button */}
      <div className="mt-3 flex items-center justify-end">
        {isMaxLevel ? (
          <span className="font-display text-xs uppercase tracking-wider text-accent text-shadow-gold">
            ★ Max Level
          </span>
        ) : (
          <button
            onClick={() => onUpgrade(weapon.id)}
            disabled={!canAfford}
            className={`font-display text-xs uppercase tracking-wider px-4 py-2 rounded border transition-all active:scale-95 ${
              canAfford
                ? 'bg-accent/20 text-accent border-accent/40 hover:bg-accent/30 glow-gold'
                : 'bg-metal text-muted-foreground border-metal-light opacity-50 cursor-not-allowed'
            }`}
          >
            🪙 {cost.toLocaleString()} — Upgrade
          </button>
        )}
      </div>
    </div>
  );
};

const ArmoryScreen = ({ onBack }: ArmoryScreenProps) => {
  const { weapons, gold, grenades, grenadeCost, upgradeWeapon, buyGrenade } =
    useGameStore();
  const canAffordGrenade = gold >= grenadeCost;

  return (
    <div className="flex-1 px-6 py-6 animate-slide-up overflow-y-auto">
      <button
        onClick={onBack}
        className="font-display text-sm uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        ← Back
      </button>

      <h2 className="font-display text-3xl font-bold uppercase tracking-[0.15em] text-primary text-shadow-blood mb-6">
        Armory
      </h2>

      {/* Weapons */}
      <div className="space-y-3 mb-8">
        {weapons.map((w) => (
          <WeaponCard
            key={w.id}
            weapon={w}
            gold={gold}
            onUpgrade={upgradeWeapon}
          />
        ))}
      </div>

      {/* Grenades section */}
      <div className="metal-surface rounded p-4 scratched-overlay border border-metal-light">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">💣</span>
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
                Grenades
              </h3>
              <p className="font-display text-2xl font-bold text-accent text-shadow-gold">
                ×{grenades}
              </p>
            </div>
          </div>
          <button
            onClick={buyGrenade}
            disabled={!canAffordGrenade}
            className={`font-display text-xs uppercase tracking-wider px-4 py-2 rounded border transition-all active:scale-95 ${
              canAffordGrenade
                ? 'bg-accent/20 text-accent border-accent/40 hover:bg-accent/30 glow-gold'
                : 'bg-metal text-muted-foreground border-metal-light opacity-50 cursor-not-allowed'
            }`}
          >
            🪙 {grenadeCost} — Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArmoryScreen;
