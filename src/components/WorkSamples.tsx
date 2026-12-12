import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  SAMPLE_EMAIL_REPLY,
  SAMPLE_LEAD_SHEET,
  SAMPLE_SOCIAL_CALENDAR,
  SAMPLE_WEEKLY_CALENDAR,
} from '../data/portfolioData';

type SampleTabId = 'calendar' | 'leads' | 'email' | 'social';

const SAMPLE_TABS: { id: SampleTabId; label: string; sampleCode: string }[] = [
  { id: 'calendar', label: 'Weekly Calendar', sampleCode: 'SAMPLE 01' },
  { id: 'leads', label: 'Lead Tracking Sheet', sampleCode: 'SAMPLE 02' },
  { id: 'email', label: 'Customer Email Reply', sampleCode: 'SAMPLE 03' },
  { id: 'social', label: 'Social Content Calendar', sampleCode: 'SAMPLE 04' },
];

export default function WorkSamples() {
  const [activeTab, setActiveTab] = useState<SampleTabId>('calendar');
  const [copiedEmailSample, setCopiedEmailSample] = useState(false);

  const handleCopyEmailSample = async () => {
    const fullText = `Subject: ${SAMPLE_EMAIL_REPLY.subject}\n\n${SAMPLE_EMAIL_REPLY.body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedEmailSample(true);
      setTimeout(() => setCopiedEmailSample(false), 2000);
    } catch {
      setCopiedEmailSample(false);
    }
  };

  return (
    <section id="samples" className="border-t border-[#E5E5E0]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-[#0F766E]">
              SAMPLE WORK · FICTIONAL DATA
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#18181B] text-balance sm:text-3xl">
              Work Samples
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#52525B]">
              Examples illustrating how I organize weekly schedules, track outreach leads, write customer replies, and plan social media posts. All names, companies, and bookings shown below are fictional samples.
            </p>
          </div>
        </div>

        {/* Interactive Sample Switcher */}
        <div
          role="tablist"
          aria-label="Work sample categories"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#E5E5E0] pb-4"
        >
          {SAMPLE_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  isSelected
                    ? 'bg-[#0F766E] text-white'
                    : 'border border-[#E5E5E0] bg-white text-[#3F3F46] hover:border-[#C4C4BC] hover:text-[#18181B]'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Sample Container */}
        <div className="mt-8 rounded-xl border border-[#E5E5E0] bg-white">
          {/* Sample Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECECE7] px-6 py-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
              <span className="font-mono font-semibold text-[#0F766E]">
                {SAMPLE_TABS.find((t) => t.id === activeTab)?.sampleCode}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#18181B]">
                {activeTab === 'calendar' && 'Weekly Client Calendar'}
                {activeTab === 'leads' && 'Lead Tracking Sheet'}
                {activeTab === 'email' && 'Customer Email Reply — Booking Change'}
                {activeTab === 'social' && 'Social Media Content Calendar'}
              </span>
              <span aria-hidden="true">·</span>
              <span>SAMPLE (Fictional Data)</span>
            </div>

            {activeTab === 'email' && (
              <button
                type="button"
                onClick={handleCopyEmailSample}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5E5E0] bg-[#F8F8F6] px-3 py-1.5 text-xs font-medium text-[#18181B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                {copiedEmailSample ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                    Copy Sample Email
                  </>
                )}
              </button>
            )}
          </div>

          {/* SAMPLE 01: Weekly Client Calendar */}
          {activeTab === 'calendar' && (
            <div className="p-6 md:p-8" role="tabpanel">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                {SAMPLE_WEEKLY_CALENDAR.map((day) => (
                  <div
                    key={day.day}
                    className="flex flex-col border-b border-[#ECECE7] pb-4 last:border-b-0 md:border-r md:border-b-0 md:pr-4 md:pb-0 md:last:border-r-0 md:last:pr-0"
                  >
                    <h3 className="text-sm font-semibold text-[#18181B]">{day.day}</h3>
                    <ul className="mt-3 space-y-3">
                      {day.blocks.map((block) => (
                        <li key={`${day.day}-${block.time}`} className="text-sm">
                          <p className="font-mono text-xs text-[#0F766E] tabular-nums">
                            {block.time}
                          </p>
                          <p className="mt-0.5 leading-snug text-[#3F3F46]">{block.task}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SAMPLE 02: Lead Tracking Sheet */}
          {activeTab === 'leads' && (
            <div className="overflow-x-auto" role="tabpanel">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#ECECE7] bg-[#FAF9F7] text-xs font-medium text-[#52525B]">
                    <th className="px-6 py-3.5">Lead Name</th>
                    <th className="px-6 py-3.5">Company (Fictional)</th>
                    <th className="px-6 py-3.5">Source</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5">Next Action</th>
                    <th className="px-6 py-3.5">Follow-Up Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECECE7]">
                  {SAMPLE_LEAD_SHEET.map((row) => (
                    <tr key={row.leadName} className="hover:bg-[#FAF9F7]/70">
                      <td className="px-6 py-4 font-medium text-[#18181B]">
                        {row.leadName}
                      </td>
                      <td className="px-6 py-4 text-[#3F3F46]">{row.company}</td>
                      <td className="px-6 py-4 text-[#52525B]">{row.source}</td>
                      <td className="px-6 py-4 font-medium text-[#0F766E]">{row.status}</td>
                      <td className="px-6 py-4 text-[#3F3F46]">{row.nextAction}</td>
                      <td className="px-6 py-4 font-mono text-xs text-[#52525B] tabular-nums whitespace-nowrap">
                        {row.followUpDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* SAMPLE 03: Customer Email Reply */}
          {activeTab === 'email' && (
            <div className="p-6 md:p-8" role="tabpanel">
              <div className="mx-auto max-w-2xl">
                <dl className="space-y-2 border-b border-[#ECECE7] pb-5 text-sm">
                  <div className="flex flex-wrap gap-2">
                    <dt className="w-16 font-medium text-[#71717A]">Subject:</dt>
                    <dd className="font-semibold text-[#18181B]">
                      {SAMPLE_EMAIL_REPLY.subject}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <dt className="w-16 font-medium text-[#71717A]">From:</dt>
                    <dd className="text-[#3F3F46]">{SAMPLE_EMAIL_REPLY.from}</dd>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <dt className="w-16 font-medium text-[#71717A]">To:</dt>
                    <dd className="text-[#3F3F46]">{SAMPLE_EMAIL_REPLY.to}</dd>
                  </div>
                </dl>

                <div className="pt-6 text-sm leading-relaxed whitespace-pre-line text-[#27272A] sm:text-[15px]">
                  {SAMPLE_EMAIL_REPLY.body}
                </div>
              </div>
            </div>
          )}

          {/* SAMPLE 04: Social Media Content Calendar */}
          {activeTab === 'social' && (
            <div className="overflow-x-auto" role="tabpanel">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#ECECE7] bg-[#FAF9F7] text-xs font-medium text-[#52525B]">
                    <th className="px-6 py-3.5">Day</th>
                    <th className="px-6 py-3.5">Platform</th>
                    <th className="px-6 py-3.5">Topic / Format</th>
                    <th className="px-6 py-3.5">Caption Focus</th>
                    <th className="px-6 py-3.5">Engagement Task</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECECE7]">
                  {SAMPLE_SOCIAL_CALENDAR.map((row) => (
                    <tr key={`${row.day}-${row.platform}`} className="hover:bg-[#FAF9F7]/70">
                      <td className="px-6 py-4 font-medium text-[#18181B]">{row.day}</td>
                      <td className="px-6 py-4 font-medium text-[#0F766E]">
                        {row.platform}
                      </td>
                      <td className="px-6 py-4 text-[#18181B]">{row.topic}</td>
                      <td className="px-6 py-4 text-[#3F3F46]">{row.captionFocus}</td>
                      <td className="px-6 py-4 text-[#52525B]">{row.engagementTask}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
