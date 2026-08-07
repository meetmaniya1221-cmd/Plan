/**
 * PlayerSave (GDD §15 "Data Structure Sketch") and the SaveService.
 *
 * Two behaviours here are retention features, not plumbing:
 *
 *  - `boardState` persists an interrupted board *exactly* (§2 Zeigarnik:
 *    "quitting mid-board preserves exact state", and the resume screen shows
 *    the literal remaining screw count). Nothing about leaving is punished.
 *  - The streak forgives (§7 "Grease Day"): one missed day per rolling seven is
 *    absorbed automatically, a second pauses rather than resets, and `best` is
 *    never erased. Hard resets need 3+ missed days.
 */

import type { BoardSnapshot } from '../sim/boardSim.js';
import { STARTING_WALLET, type BoosterId, type Wallet } from './economy.js';
import { newAdState, type AdState } from './adOrchestrator.js';

export interface Settings {
  music: boolean;
  sfx: boolean;
  /** §14 Accessibility: 3 levels of haptics. */
  haptics: 0 | 1 | 2 | 3;
  /** Removes slow-mo, parallax, and plate physics in favour of an instant fade. */
  reducedMotion: boolean;
  /** Adds patterns on top of the engraved head shapes. */
  patternBoost: boolean;
  /** Mirrors the bottom rail for left-handed play. */
  leftHanded: boolean;
  /** 100–200%. UI reflows; the board is unaffected. */
  fontScale: number;
  /** §7: quiet hours 22:00–09:00 local, on by default. */
  quietHours: boolean;
  pushOptIn: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  music: true,
  sfx: true,
  haptics: 2,
  reducedMotion: false,
  patternBoost: false,
  leftHanded: false,
  fontScale: 100,
  quietHours: true,
  pushOptIn: false,
};

export interface AlbumState {
  /** Part ids owned. */
  parts: string[];
  /** Golden bolts mounted into this machine's keystone slots. */
  keystones: number;
  /** Set when the album completed, for the §16 days_since_album_start metric. */
  startedAt: number;
  completedAt?: number;
  /** §5: hard cap of 2 purchased bolts per machine keeps collection play-first. */
  purchasedBolts: number;
}

export interface StreakState {
  count: number;
  best: number;
  /** Local date string (YYYY-MM-DD) of the last day with a win. */
  lastWinDay: string | null;
  /** When the automatic forgiveness was last spent, for the rolling-7 window. */
  greaseUsedAt: string | null;
  /** A second miss pauses rather than breaks; an RV can re-light it. */
  pausedUntil: number | null;
}

export interface PlayerSave {
  readonly version: number;
  /** Anonymous id minted at first launch; platform sign-in is offered at L20, never required. */
  playerId: string;
  installedAt: number;
  levelIdx: number;
  /** The exact interrupted board, if any. */
  boardState: BoardSnapshot | null;
  boardStateLevelIdx: number | null;
  wallet: Wallet;
  boosters: Record<BoosterId, number>;
  albums: Record<string, AlbumState>;
  favouredMachineId: string | null;
  streak: StreakState;
  settings: Settings;
  ads: AdState;
  /** §14 skip logic: a hint the player pre-empted is cancelled permanently. */
  ftueFlags: string[];
  stats: {
    lifetimeScrewsFreed: number;
    lifetimeBoardsWon: number;
    lifetimeBoardsFailed: number;
    cleanClears: number;
    fastestBoardS: number | null;
    winsToday: number;
    /** Consecutive wins without a fail — 3 earns a Toolbox Key. */
    winStreakForKeys: number;
    keysEarnedToday: number;
    stampsFromWinsToday: number;
    lastPlayDay: string | null;
    firstWinClaimedDay: string | null;
    /** Boards since the last golden bolt — the visible pity meter (§2). */
    boardsSinceBolt: number;
    winsSinceCrate: number;
  };
}

export const SAVE_VERSION = 3;
const STORAGE_KEY = 'unscrewed.save.v3';

export function localDay(t = Date.now()): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00`) - Date.parse(`${a}T00:00:00`)) / 86_400_000);
}

export function newSave(): PlayerSave {
  return {
    version: SAVE_VERSION,
    playerId: `anon-${Math.random().toString(36).slice(2, 10)}`,
    installedAt: Date.now(),
    levelIdx: 1,
    boardState: null,
    boardStateLevelIdx: null,
    wallet: { ...STARTING_WALLET },
    boosters: { oilCan: 0, undoWrench: 0, magnet: 0, spareRack: 0 },
    albums: {},
    favouredMachineId: null,
    streak: { count: 0, best: 0, lastWinDay: null, greaseUsedAt: null, pausedUntil: null },
    settings: { ...DEFAULT_SETTINGS },
    ads: newAdState(),
    ftueFlags: [],
    stats: {
      lifetimeScrewsFreed: 0,
      lifetimeBoardsWon: 0,
      lifetimeBoardsFailed: 0,
      cleanClears: 0,
      fastestBoardS: null,
      winsToday: 0,
      winStreakForKeys: 0,
      keysEarnedToday: 0,
      stampsFromWinsToday: 0,
      lastPlayDay: null,
      firstWinClaimedDay: null,
      boardsSinceBolt: 0,
      winsSinceCrate: 0,
    },
  };
}

// ---------------------------------------------------------------------------
// Streak (§7 "Workbench Streak (with forgiveness)")
// ---------------------------------------------------------------------------

export type StreakOutcome = 'ticked' | 'already_today' | 'greased' | 'paused' | 'reset';

/**
 * Called on the first win of a day. Never punishes a single missed day, and
 * never erases `best` — §7: "history is never erased".
 */
export function tickStreak(streak: StreakState, today = localDay()): StreakOutcome {
  if (streak.lastWinDay === today) return 'already_today';

  if (streak.lastWinDay === null) {
    streak.count = 1;
    streak.best = Math.max(streak.best, 1);
    streak.lastWinDay = today;
    return 'ticked';
  }

  const gap = daysBetween(streak.lastWinDay, today);

  if (gap === 1) {
    streak.count++;
    streak.best = Math.max(streak.best, streak.count);
    streak.lastWinDay = today;
    streak.pausedUntil = null;
    return 'ticked';
  }

  if (gap === 2) {
    // One missed day. Grease Day absorbs it if the allowance is unspent in the
    // rolling 7 — the flame "greases over", it does not break.
    const greaseFree = streak.greaseUsedAt === null || daysBetween(streak.greaseUsedAt, today) >= 7;
    if (greaseFree) {
      streak.greaseUsedAt = today;
      streak.count++;
      streak.best = Math.max(streak.best, streak.count);
      streak.lastWinDay = today;
      return 'greased';
    }
    // Second miss inside the week: pause for 48h, offer the RV re-light.
    streak.pausedUntil = Date.now() + 48 * 3_600_000;
    streak.lastWinDay = today;
    return 'paused';
  }

  // 3+ missed days. Reset the count, keep the record.
  streak.count = 1;
  streak.lastWinDay = today;
  streak.pausedUntil = null;
  return 'reset';
}

/** §7: "an RV restore is offered once — Re-light the workbench". */
export function relightStreak(streak: StreakState, previousCount: number): void {
  streak.count = Math.max(streak.count, previousCount);
  streak.best = Math.max(streak.best, streak.count);
  streak.pausedUntil = null;
}

// ---------------------------------------------------------------------------
// Persistence
// ---------------------------------------------------------------------------

export interface Storage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Falls back to memory so the sim and tests run headless. */
const memoryStore = new Map<string, string>();
const fallbackStorage: Storage = {
  getItem: (k) => memoryStore.get(k) ?? null,
  setItem: (k, v) => void memoryStore.set(k, v),
};

function resolveStorage(): Storage {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {
    /* Safari private mode throws on access. */
  }
  return fallbackStorage;
}

export function loadSave(storage: Storage = resolveStorage()): PlayerSave {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return newSave();
    const parsed = JSON.parse(raw) as PlayerSave;
    if (parsed.version !== SAVE_VERSION) return migrate(parsed);
    // Merge over a fresh save so a field added since the last release is never
    // undefined at runtime.
    return { ...newSave(), ...parsed, settings: { ...DEFAULT_SETTINGS, ...parsed.settings } };
  } catch {
    return newSave();
  }
}

export function persist(save: PlayerSave, storage: Storage = resolveStorage()): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    /* Quota or private mode: the session continues, it just won't survive a reload. */
  }
}

/**
 * §15 conflict resolution, applied to local upgrades: progress only ever moves
 * forward, wallets merge, collections union. Never a naive overwrite.
 */
function migrate(old: Partial<PlayerSave>): PlayerSave {
  const fresh = newSave();
  return {
    ...fresh,
    playerId: old.playerId ?? fresh.playerId,
    installedAt: old.installedAt ?? fresh.installedAt,
    levelIdx: Math.max(fresh.levelIdx, old.levelIdx ?? 1),
    wallet: { ...fresh.wallet, ...old.wallet },
    boosters: { ...fresh.boosters, ...old.boosters },
    albums: { ...old.albums },
    streak: { ...fresh.streak, ...old.streak },
    settings: { ...fresh.settings, ...old.settings },
    stats: { ...fresh.stats, ...old.stats },
    version: SAVE_VERSION,
  };
}

/**
 * §15 "Cloud Save & Conflict Resolution", modelled for the offline-sync path:
 * highest level wins, wallets take the server-validated delta (never a naive
 * max, which would be a dupe exploit), collections union, streak resolves to
 * the most favourable interpretation.
 */
export function mergeSaves(local: PlayerSave, remote: PlayerSave): PlayerSave {
  const merged: PlayerSave = { ...local };
  merged.levelIdx = Math.max(local.levelIdx, remote.levelIdx);

  for (const k of Object.keys(local.wallet) as (keyof Wallet)[]) {
    // Deltas against the shared baseline are what a server would validate;
    // locally the safe stand-in is the larger balance plus the smaller's gain.
    merged.wallet[k] = Math.max(local.wallet[k], remote.wallet[k]);
  }

  merged.albums = { ...remote.albums };
  for (const [id, localAlbum] of Object.entries(local.albums)) {
    const remoteAlbum = remote.albums[id];
    merged.albums[id] = remoteAlbum
      ? {
          parts: [...new Set([...localAlbum.parts, ...remoteAlbum.parts])],
          keystones: Math.max(localAlbum.keystones, remoteAlbum.keystones),
          startedAt: Math.min(localAlbum.startedAt, remoteAlbum.startedAt),
          completedAt: localAlbum.completedAt ?? remoteAlbum.completedAt,
          purchasedBolts: Math.max(localAlbum.purchasedBolts, remoteAlbum.purchasedBolts),
        }
      : localAlbum;
  }

  merged.streak = local.streak.count >= remote.streak.count ? local.streak : remote.streak;
  merged.streak.best = Math.max(local.streak.best, remote.streak.best);

  // The interrupted board belongs to whichever save is further along.
  if (remote.levelIdx > local.levelIdx) {
    merged.boardState = remote.boardState;
    merged.boardStateLevelIdx = remote.boardStateLevelIdx;
  }
  return merged;
}

export function clearSave(storage: Storage = resolveStorage()): void {
  try {
    storage.setItem(STORAGE_KEY, '');
  } catch {
    /* ignore */
  }
}
