import { create } from 'zustand';

export type WeaponId = 'pistol' | 'shotgun' | 'uzi' | 'grenade_launcher';

export interface Weapon {
  id: WeaponId;
  name: string;
  level: number;
  maxLevel: number;
  upgradeCosts: number[];
  icon: string;
  description: string;
}

export interface GameState {
  gold: number;
  grenades: number;
  grenadeCost: number;
  weapons: Weapon[];
  settings: {
    sensitivity: number;
    musicVolume: number;
    sfxVolume: number;
    bloodGore: boolean;
    screenShake: boolean;
  };
  upgradeWeapon: (id: WeaponId) => void;
  buyGrenade: () => void;
  updateSetting: <K extends keyof GameState['settings']>(key: K, value: GameState['settings'][K]) => void;
}

export const useGameStore = create<GameState>((set) => ({
  gold: 2500,
  grenades: 3,
  grenadeCost: 150,
  weapons: [
    {
      id: 'pistol',
      name: 'M1911 Pistol',
      level: 2,
      maxLevel: 5,
      upgradeCosts: [0, 200, 400, 800, 1500],
      icon: '🔫',
      description: 'Reliable sidearm. Decent damage.',
    },
    {
      id: 'shotgun',
      name: 'Combat Shotgun',
      level: 1,
      maxLevel: 5,
      upgradeCosts: [0, 350, 700, 1200, 2000],
      icon: '💥',
      description: 'Devastating at close range.',
    },
    {
      id: 'uzi',
      name: 'Micro Uzi',
      level: 1,
      maxLevel: 5,
      upgradeCosts: [0, 300, 600, 1000, 1800],
      icon: '⚡',
      description: 'High fire rate. Spray & pray.',
    },
    {
      id: 'grenade_launcher',
      name: 'M79 Thumper',
      level: 0,
      maxLevel: 5,
      upgradeCosts: [500, 800, 1200, 2000, 3500],
      icon: '💣',
      description: 'Area damage. Obliterates hordes.',
    },
  ],
  settings: {
    sensitivity: 50,
    musicVolume: 70,
    sfxVolume: 80,
    bloodGore: true,
    screenShake: true,
  },
  upgradeWeapon: (id) =>
    set((state) => {
      const weapon = state.weapons.find((w) => w.id === id);
      if (!weapon || weapon.level >= weapon.maxLevel) return state;
      const cost = weapon.upgradeCosts[weapon.level];
      if (state.gold < cost) return state;
      return {
        gold: state.gold - cost,
        weapons: state.weapons.map((w) =>
          w.id === id ? { ...w, level: w.level + 1 } : w
        ),
      };
    }),
  buyGrenade: () =>
    set((state) => {
      if (state.gold < state.grenadeCost) return state;
      return {
        gold: state.gold - state.grenadeCost,
        grenades: state.grenades + 1,
      };
    }),
  updateSetting: (key, value) =>
    set((state) => ({
      settings: { ...state.settings, [key]: value },
    })),
}));
