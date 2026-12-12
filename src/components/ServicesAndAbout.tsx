import { PROFILE, SERVICES, TOOLS } from '../data/portfolioData';

export default function ServicesAndAbout() {
  return (
    <>
      {/* About Section */}
      <section id="about" className="border-t border-[#E5E5E0] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl">
                About Me
              </h2>
              <p className="mt-2 text-sm text-[#71717A]">
                6+ years of support experience
              </p>
            </div>

            <div className="md:col-span-8">
              <p className="max-w-2xl text-base leading-[1.75] text-[#3F3F46] sm:text-lg">
                {PROFILE.aboutParagraph}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#ECECE7] pt-6 text-sm text-[#52525B]">
                <span>Administrative support</span>
                <span aria-hidden="true" className="text-[#C4C4BC]">
                  ·
                </span>
                <span>Scheduling &amp; booking</span>
                <span aria-hidden="true" className="text-[#C4C4BC]">
                  ·
                </span>
                <span>Customer service &amp; sales</span>
                <span aria-hidden="true" className="text-[#C4C4BC]">
                  ·
                </span>
                <span>Front desk &amp; clinic support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-t border-[#E5E5E0]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#18181B] text-balance sm:text-3xl">
              How I Support Your Team
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52525B]">
              Focused administrative, customer care, sales, and engagement support tailored to keep daily workflows steady and clients well looked after.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5E5E0] bg-white p-7 md:p-8"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                    {service.index}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#18181B]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {service.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#EFEFEA] pt-5 text-sm text-[#27272A]">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span className="text-[#0F766E]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Tools Row */}
          <div id="tools" className="mt-14 border-t border-[#E5E5E0] pt-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-semibold text-[#18181B]">
                  Tools &amp; Systems
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Platforms I use to manage schedules, intake records, and client bookings.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-8">
                {TOOLS.map((tool) => (
                  <div key={tool.name} className="border-b border-[#E5E5E0] pb-4">
                    <p className="text-base font-medium text-[#18181B]">{tool.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
                      {tool.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
