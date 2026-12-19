import React from "react";
import {
  BLUESCALE_PRO_MONTHLY,
  PRO_MAX_PARALLEL_SESSIONS,
  REFERENCE_CONFIG,
  calcCosts,
  fmtPct,
  fmtUSD,
} from "@/lib/savingsModel";

const ref = (attendees: number) => calcCosts({ ...REFERENCE_CONFIG, attendees });
const refConfigText = `${REFERENCE_CONFIG.moderators} moderators, ${REFERENCE_CONFIG.hoursPerSession}-hour sessions, ${REFERENCE_CONFIG.sessionsPerMonth} sessions a month`;

export const faqs = [
  {
    question: "How is BlueScale's pricing different from Zoom Webinar or Livestorm?",
    answer:
      `Traditional webinar infrastructure is billed for every attendee, every hour. BlueScale Pro is a flat ${fmtUSD(BLUESCALE_PRO_MONTHLY)}/month for up to ${PRO_MAX_PARALLEL_SESSIONS} parallel sessions and streams to attendees for free via YouTube or Twitch. A 2,000-attendee webinar (${refConfigText}) costs ~${fmtUSD(ref(2000).traditional)}/mo on traditional infrastructure versus ${fmtUSD(BLUESCALE_PRO_MONTHLY)}/mo on BlueScale — ${fmtPct(ref(2000).savingsPct)} less.`,
  },
  {
    question: "What does BlueScale cost for a 500, 2,000, or 8,000-attendee event?",
    answer:
      `BlueScale Pro is ${fmtUSD(BLUESCALE_PRO_MONTHLY)}/month flat regardless of audience size or session length, with a 14-day free trial. With ${refConfigText}, traditional infrastructure costs approximately ${fmtUSD(ref(500).traditional)}/mo at 500 attendees, ${fmtUSD(ref(2000).traditional)}/mo at 2,000, and ${fmtUSD(ref(8000).traditional)}/mo at 8,000.`,
  },
  {
    question: "How does BlueScale stream to so many attendees cheaply?",
    answer:
      "BlueScale uses YouTube and Twitch as the attendee delivery layer (free, unlimited scale) while running the moderator/host experience and bidirectional chat sync on its own infrastructure.",
  },
  {
    question: "What integrations does BlueScale support?",
    answer:
      "BlueScale integrates with Zoom, Slack, YouTube, and Twitch among other tools.",
  },
];

const FAQSection: React.FC = () => {
  return (
    <section className="bg-slate-50 py-24 px-6 sm:px-8 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-sky-500 bg-sky-50 px-4 py-2 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white rounded-2xl border border-slate-100 hover:border-sky-200 transition-all duration-300"
            >
              <summary className="cursor-pointer list-none px-8 py-6 text-lg font-semibold text-slate-900 flex items-center justify-between gap-4">
                {faq.question}
                <span className="text-sky-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-8 pb-6 text-slate-500 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
