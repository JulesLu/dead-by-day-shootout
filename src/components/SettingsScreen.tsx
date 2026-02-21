import { useGameStore } from '@/store/gameStore';

interface SettingsScreenProps {
  onBack: () => void;
}

const SliderSetting = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <span className="font-display text-sm uppercase tracking-wider text-foreground">{label}</span>
      <span className="font-display text-sm text-accent">{value}%</span>
    </div>
    <input
      type="range"
      min={0}
      max={100}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-2 rounded-sm appearance-none cursor-pointer bg-metal accent-primary [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-[0_0_8px_hsl(0_90%_50%/0.5)]"
    />
  </div>
);

const ToggleSetting = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) => (
  <div className="flex justify-between items-center py-2">
    <span className="font-display text-sm uppercase tracking-wider text-foreground">{label}</span>
    <button
      onClick={() => onChange(!value)}
      className={`w-14 h-7 rounded-sm border transition-colors relative ${
        value
          ? 'bg-primary border-blood-glow glow-red'
          : 'bg-metal border-metal-light'
      }`}
    >
      <div
        className={`absolute top-0.5 w-6 h-6 rounded-sm bg-foreground transition-transform ${
          value ? 'left-7' : 'left-0.5'
        }`}
      />
    </button>
  </div>
);

const SettingsScreen = ({ onBack }: SettingsScreenProps) => {
  const { settings, updateSetting } = useGameStore();

  return (
    <div className="flex-1 px-6 py-6 animate-slide-up overflow-y-auto">
      <button
        onClick={onBack}
        className="font-display text-sm uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        ← Back
      </button>

      <h2 className="font-display text-3xl font-bold uppercase tracking-[0.15em] text-primary text-shadow-blood mb-8">
        Settings
      </h2>

      <div className="space-y-6 max-w-sm">
        <div className="metal-surface rounded p-4 space-y-5 scratched-overlay">
          <h3 className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground border-b border-metal-light pb-2">
            Controls
          </h3>
          <SliderSetting
            label="Sensitivity"
            value={settings.sensitivity}
            onChange={(v) => updateSetting('sensitivity', v)}
          />
        </div>

        <div className="metal-surface rounded p-4 space-y-5 scratched-overlay">
          <h3 className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground border-b border-metal-light pb-2">
            Audio
          </h3>
          <SliderSetting
            label="Music Volume"
            value={settings.musicVolume}
            onChange={(v) => updateSetting('musicVolume', v)}
          />
          <SliderSetting
            label="SFX Volume"
            value={settings.sfxVolume}
            onChange={(v) => updateSetting('sfxVolume', v)}
          />
        </div>

        <div className="metal-surface rounded p-4 space-y-3 scratched-overlay">
          <h3 className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground border-b border-metal-light pb-2">
            Gameplay
          </h3>
          <ToggleSetting
            label="Blood & Gore"
            value={settings.bloodGore}
            onChange={(v) => updateSetting('bloodGore', v)}
          />
          <ToggleSetting
            label="Screen Shake"
            value={settings.screenShake}
            onChange={(v) => updateSetting('screenShake', v)}
          />
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
