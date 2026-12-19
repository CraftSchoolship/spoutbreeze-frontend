import React from "react";
import {
  BLUESCALE_PRO_MONTHLY,
  PRO_MAX_PARALLEL_SESSIONS,
  REFERENCE_CONFIG,
  TRADITIONAL_RATE_PER_HOUR,
  TRADITIONAL_USERS_PER_UNIT,
  calcCosts,
  fmtPct,
  fmtUSD,
} from "@/lib/savingsModel";

const rows = [500, 2000, 8000].map((attendees) => {
  const c = calcCosts({ ...REFERENCE_CONFIG, attendees });
  return {
    attendees: attendees.toLocaleString("en-US"),
    traditional: `${fmtUSD(c.traditional)}/mo`,
    blueScale: `${fmtUSD(c.blueScale)}/mo`,
    savings: fmtPct(c.savingsPct),
  };
});

const SavingsComparisonSection: React.FC = () => {
  return (
    <section aria-labelledby="savings-heading" className="bg-slate-50 py-24 px-6 sm:px-8 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-sky-500 bg-sky-50 px-4 py-2 rounded-full mb-4">
            PRICING
          </span>
          <h2 id="savings-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Cost comparison: BlueScale vs traditional webinar platforms
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            BlueScale Pro is one flat monthly price. Attendees watch free streams via YouTube or Twitch.
            Traditional infrastructure is billed for every attendee, every hour.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
          <table className="w-full text-left">
            <caption className="caption-bottom px-6 py-4 text-sm text-slate-400 border-t border-slate-100">
              Monthly cost by audience size ({REFERENCE_CONFIG.moderators} moderators, {REFERENCE_CONFIG.hoursPerSession}h sessions,{" "}
              {REFERENCE_CONFIG.sessionsPerMonth} sessions/month)
            </caption>
            <thead>
              <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th scope="col" className="px-6 py-4">Attendees</th>
                <th scope="col" className="px-6 py-4">Traditional platforms</th>
                <th scope="col" className="px-6 py-4">BlueScale</th>
                <th scope="col" className="px-6 py-4">Savings</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.attendees} className="border-t border-slate-100">
                  <td className="px-6 py-4 font-medium text-slate-700">{row.attendees}</td>
                  <td className="px-6 py-4 font-bold text-red-500">{row.traditional}</td>
                  <td className="px-6 py-4 font-bold text-teal-600">{row.blueScale}</td>
                  <td className="px-6 py-4 font-bold text-slate-700">{row.savings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-slate-400 text-center mt-6">
          <strong className="text-slate-500">Formula —</strong> Traditional: ceil((attendees + moderators) / {TRADITIONAL_USERS_PER_UNIT}) × ${TRADITIONAL_RATE_PER_HOUR.toFixed(2)}/h × hours × parallel sessions × sessions/month. BlueScale: Pro plan, {fmtUSD(BLUESCALE_PRO_MONTHLY)}/mo flat (up to {PRO_MAX_PARALLEL_SESSIONS} parallel sessions).
        </p>
      </div>
    </section>
  );
};

export default SavingsComparisonSection;
