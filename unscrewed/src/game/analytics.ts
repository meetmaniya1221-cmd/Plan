/**
 * GDD §16 "Analytics Plan" — the event taxonomy, typed.
 *
 * The taxonomy is expressed as a discriminated union so a mis-named parameter
 * is a compile error rather than a silently-null column in BigQuery three weeks
 * after launch. In production the sink is Firebase Analytics with a BigQuery
 * export; here it is an in-memory ring buffer that the Profile screen can show,
 * which also makes the funnels testable.
 */

export type AnalyticsEvent =
  | { name: 'session_start'; source: 'organic' | 'push' | 'widget' }
  | { name: 'session_end'; session_len_s: number; boards_played: number }
  | { name: 'board_start'; board_id: string; level_idx: number; attempt_n: number; boosters_preloaded: string[] }
  | {
      name: 'screw_freed';
      screw_type: string;
      color: string;
      layer_idx: number;
      tray_depth_after: number;
      ms_since_board_start: number;
    }
  | { name: 'bar_packed'; color: string; bars_packed_n: number; tray_drained_n: number }
  | { name: 'tray_warning'; board_id: string; screws_remaining: number; ms_in_board: number }
  | { name: 'save_me_offered'; board_id: string; attempt_n: number }
  | { name: 'save_me_taken'; method: 'rv' | 'brass'; board_id: string; attempt_n: number }
  | {
      name: 'board_result';
      result: 'win' | 'fail' | 'quit';
      duration_s: number;
      clean_clear: boolean;
      saves_used: number;
      boosters_used: string[];
      level_idx: number;
      board_id: string;
    }
  | { name: 'crate_opened'; contents_type: string; rarity: string; doubled: boolean; machine_id: string }
  | { name: 'part_mounted'; machine_id: string; parts_total: number }
  | { name: 'machine_completed'; machine_id: string; parts_total: number; days_since_album_start: number }
  | { name: 'golden_bolt_earned'; source: 'plate' | 'crate' | 'event' | 'purchase'; pity_counter: number }
  | { name: 'rv_offered'; placement: string }
  | { name: 'rv_completed'; placement: string }
  | { name: 'inter_shown'; s_since_last_ad: number; daily_count: number }
  | { name: 'iap_view'; sku: string }
  | { name: 'iap_purchase'; sku: string; usd: number; days_since_install: number; prior_purchases: number }
  | { name: 'event_joined'; event_id: string }
  | { name: 'event_milestone'; event_id: string; rung_or_meter: number }
  | { name: 'booster_used'; booster_id: string; board_band: string; outcome: 'win' | 'fail' | 'pending' }
  | { name: 'level_unlocked'; feature_id: string; level_idx: number };

export interface LoggedEvent {
  readonly event: AnalyticsEvent;
  readonly t: number;
}

type Sink = (e: LoggedEvent) => void;

const RING_SIZE = 500;

class Analytics {
  private ring: LoggedEvent[] = [];
  private sinks: Sink[] = [];
  private sessionStart = 0;
  private boardsThisSession = 0;

  addSink(sink: Sink): void {
    this.sinks.push(sink);
  }

  track(event: AnalyticsEvent): void {
    const logged: LoggedEvent = { event, t: Date.now() };
    this.ring.push(logged);
    if (this.ring.length > RING_SIZE) this.ring.shift();
    for (const s of this.sinks) s(logged);

    if (event.name === 'session_start') {
      this.sessionStart = logged.t;
      this.boardsThisSession = 0;
    }
    if (event.name === 'board_start') this.boardsThisSession++;
  }

  endSession(): void {
    if (this.sessionStart === 0) return;
    this.track({
      name: 'session_end',
      session_len_s: Math.round((Date.now() - this.sessionStart) / 1000),
      boards_played: this.boardsThisSession,
    });
    this.sessionStart = 0;
  }

  recent(n = 50): readonly LoggedEvent[] {
    return this.ring.slice(-n);
  }

  count(name: AnalyticsEvent['name']): number {
    return this.ring.filter((e) => e.event.name === name).length;
  }

  clear(): void {
    this.ring = [];
  }
}

export const analytics = new Analytics();

// ---------------------------------------------------------------------------
// §16 "KPI Targets" — the bands the dashboards alert against
// ---------------------------------------------------------------------------

export interface KpiTarget {
  readonly kpi: string;
  readonly min: number;
  readonly max: number;
  readonly launchValue: number;
  readonly unit: '%' | 'min' | 'count' | 'usd';
}

export const KPI_TARGETS: readonly KpiTarget[] = [
  { kpi: 'Tutorial completion', min: 92, max: 100, launchValue: 94, unit: '%' },
  { kpi: 'D1 retention', min: 45, max: 52, launchValue: 48, unit: '%' },
  { kpi: 'D7 retention', min: 18, max: 22, launchValue: 20, unit: '%' },
  { kpi: 'D30 retention', min: 8, max: 11, launchValue: 9.5, unit: '%' },
  { kpi: 'Avg session length', min: 9, max: 12, launchValue: 10.5, unit: 'min' },
  { kpi: 'Sessions/DAU', min: 3, max: 5, launchValue: 3.8, unit: 'count' },
  { kpi: 'Boards/DAU', min: 18, max: 26, launchValue: 22, unit: 'count' },
  { kpi: 'Ads/DAU', min: 6, max: 9, launchValue: 7.5, unit: 'count' },
  { kpi: 'Save-me acceptance at overflow', min: 55, max: 65, launchValue: 60, unit: '%' },
  { kpi: 'Payer conversion (D30)', min: 1.8, max: 2.5, launchValue: 2.0, unit: '%' },
  { kpi: 'ARPDAU blended', min: 0.13, max: 0.2, launchValue: 0.15, unit: 'usd' },
  { kpi: 'Crash-free sessions', min: 99.6, max: 100, launchValue: 99.6, unit: '%' },
];

/**
 * §16 "Difficulty Drop-Off Monitoring": any board with fail > band ceiling
 * +5pts, quit > 3%, or save-me > 25% for 48h triggers review and a hot-swap.
 */
export const WATCHLIST_THRESHOLDS = {
  failOverBandCeilingPts: 5,
  quitRate: 0.03,
  saveMeRate: 0.25,
  windowHours: 48,
} as const;

export function needsReview(
  observed: { failRate: number; quitRate: number; saveMeRate: number },
  bandCeiling: number,
): boolean {
  return (
    observed.failRate > bandCeiling + WATCHLIST_THRESHOLDS.failOverBandCeilingPts / 100 ||
    observed.quitRate > WATCHLIST_THRESHOLDS.quitRate ||
    observed.saveMeRate > WATCHLIST_THRESHOLDS.saveMeRate
  );
}
