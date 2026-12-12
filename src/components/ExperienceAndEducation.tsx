import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export default function ExperienceAndEducation() {
  return (
    <section id="experience" className="border-t border-[#E5E5E0] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl">
              Experience
            </h2>
            <p className="mt-2.5 text-base text-[#52525B]">
              A timeline across virtual assistance, customer service, sales, hotel front desk, and clinic administration.
            </p>

            <ol className="mt-10 divide-y divide-[#ECECE7] border-t border-b border-[#ECECE7]">
              {EXPERIENCE.map((item) => (
                <li
                  key={`${item.role}-${item.organization}-${item.period}`}
                  className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums sm:col-span-3">
                    {item.period}
                  </span>
                  <div className="sm:col-span-9">
                    <h3 className="text-base font-semibold text-[#18181B]">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#52525B]">{item.organization}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Education */}
          <div id="education" className="lg:col-span-5">
            <div className="rounded-xl border border-[#E5E5E0] bg-[#F8F8F6] p-7 md:p-8">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#18181B]">
                Education
              </h2>
              <p className="mt-2 text-sm text-[#52525B]">
                Academic background at VMA Global College.
              </p>

              <ul className="mt-8 divide-y divide-[#E5E5E0] border-t border-[#E5E5E0]">
                {EDUCATION.map((edu) => (
                  <li key={edu.program} className="py-5 first:pt-5 last:pb-0">
                    <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                      {edu.year}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-[#18181B]">
                      {edu.program}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#52525B]">{edu.institution}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
