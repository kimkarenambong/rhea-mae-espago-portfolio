import { useState } from 'react';
import { ArrowRight, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PORTRAIT_URL = '/assets/aistudio/IMG_0712_461c4414.png';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left Column: Primary Identity & CTA */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-medium text-[#0F766E]">{PROFILE.roleLine}</p>

          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#18181B] text-balance sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            {PROFILE.name}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#3F3F46] text-balance sm:text-xl">
            {PROFILE.headline}
          </p>

          <p className="mt-4 text-sm text-[#71717A]">
            Based in {PROFILE.location} <span aria-hidden="true">·</span> Available for remote roles
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#samples"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D4D4CE] bg-white px-5 py-3 text-sm font-medium text-[#18181B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#A1A19A] hover:bg-[#F3F3EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              View Work Samples
            </a>
          </div>
        </div>

        {/* Right Column: Portrait Photo */}
        <div className="lg:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#E5E5E0] bg-white lg:h-full lg:aspect-auto lg:min-h-[420px]">
            {imgError ? (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-[#EFEFEA] p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D4D2C8] bg-[#F8F8F6] text-[#71717A]">
                  <User className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-medium text-[#27272A]">{PROFILE.name}</p>
                <p className="mt-1 text-xs text-[#71717A]">{PROFILE.location}</p>
              </div>
            ) : (
              <img
                src={PORTRAIT_URL}
                alt="Rhea Mae Espago, Virtual Assistant"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
