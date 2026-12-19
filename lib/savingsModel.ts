// Shared pricing model for the landing-page savings calculator, the savings
// comparison table and the FAQ, so all of them show the same numbers.

// ─── BlueScale (real plans, see backend PaymentService.get_available_plans) ──
// Pro: $69/mo flat, up to 10 concurrent streams, unlimited stream duration.
// Above 10 parallel sessions is Enterprise (custom pricing).
export const BLUESCALE_PRO_MONTHLY = 69;
export const PRO_MAX_PARALLEL_SESSIONS = 10;

// ─── Traditional self-hosted / per-seat webinar infrastructure ───────────────
// Billed per server-hour: every block of 20 users (attendees + moderators)
// needs capacity for every hour of every session.
export const TRADITIONAL_USERS_PER_UNIT = 20;
export const TRADITIONAL_RATE_PER_HOUR = 2.5; // USD per 20 users per hour

export interface SavingsInputs {
  attendees: number;
  moderators: number;
  hoursPerSession: number;
  parallelSessions: number;
  sessionsPerMonth: number;
}

export interface SavingsResult {
  traditional: number;
  blueScale: number;
  savings: number;
  savingsPct: number;
}

export function traditionalUnits(users: number) {
  return Math.max(1, Math.ceil(users / TRADITIONAL_USERS_PER_UNIT));
}

export function calcCosts(i: SavingsInputs): SavingsResult {
  const traditional = Math.round(
    traditionalUnits(i.attendees + i.moderators) *
      TRADITIONAL_RATE_PER_HOUR *
      i.hoursPerSession *
      i.parallelSessions *
      i.sessionsPerMonth,
  );
  const blueScale = BLUESCALE_PRO_MONTHLY;
  const savings = Math.max(0, traditional - blueScale);
  // Round down to one decimal so a large saving never displays as "100%".
  const savingsPct = traditional > 0 ? Math.floor((savings / traditional) * 1000) / 10 : 0;
  return { traditional, blueScale, savings, savingsPct };
}

/** Rows for the "cost at scale" table: ¼×, 1× and 4× the chosen audience. */
export function scaleTiers(i: SavingsInputs) {
  const levels = [
    Math.max(20, Math.round(i.attendees * 0.25)),
    i.attendees,
    Math.min(20000, i.attendees * 4),
  ];
  return Array.from(new Set(levels)).map((attendees) => ({
    attendees,
    isCurrent: attendees === i.attendees,
    ...calcCosts({ ...i, attendees }),
  }));
}

export function fmtUSD(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function fmtPct(p: number) {
  return `${Number.isInteger(p) ? p : p.toFixed(1)}%`;
}

/** "ceil((2,000 + 5) / 20) × $2.50/h × 2h × 4 parallel × 4 sessions/mo" */
export function traditionalFormula(i: SavingsInputs) {
  return (
    `ceil((${i.attendees.toLocaleString("en-US")} + ${i.moderators}) / ${TRADITIONAL_USERS_PER_UNIT}) × ` +
    `$${TRADITIONAL_RATE_PER_HOUR.toFixed(2)}/h × ${i.hoursPerSession}h × ` +
    `${i.parallelSessions} parallel × ${i.sessionsPerMonth} sessions/mo`
  );
}

// Reference configuration used by the static comparison table and the FAQ.
export const REFERENCE_CONFIG: Omit<SavingsInputs, "attendees"> = {
  moderators: 5,
  hoursPerSession: 2,
  parallelSessions: 1,
  sessionsPerMonth: 4,
};
