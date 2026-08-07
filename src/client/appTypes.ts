/** Shared contract between the app shell and the meta screens. */

import type { BoosterId } from '../game/economy.js';
import type { PlayerSave } from '../game/save.js';
import type { RvPlacement } from '../game/adOrchestrator.js';

export interface Actions {
  save(): PlayerSave;
  persistNow(): void;
  goto(screen: ScreenId): void;
  refresh(): void;
  buyBooster(id: BoosterId): void;
  /** Mock rewarded video: resolves true when the player "watched" it. */
  watchRv(placement: RvPlacement, label: string): Promise<boolean>;
  chooseMachine(machineId: string): void;
  mountBolts(machineId: string): void;
  toast(message: string): void;
}

export type ScreenId = 'bench' | 'workshop' | 'events' | 'shop' | 'profile';

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
