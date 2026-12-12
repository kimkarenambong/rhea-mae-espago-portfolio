import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactFooter() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'linkedin' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderCompany, setSenderCompany] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [draftLaunched, setDraftLaunched] = useState(false);

  const handleCopy = async (field: 'email' | 'phone' | 'linkedin', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleComposeEmail = (e: FormEvent) => {
    e.preventDefault();
    const subject = senderCompany.trim()
      ? `Virtual Assistant Inquiry — ${senderCompany.trim()}`
      : 'Virtual Assistant Inquiry';
    const greeting = senderName.trim()
      ? `Hi Rhea,\n\nMy name is ${senderName.trim()}${senderCompany.trim() ? ` (${senderCompany.trim()})` : ''}.\n\n`
      : 'Hi Rhea,\n\n';
    const body = `${greeting}${messageBody.trim() || 'I would love to discuss how we can work together.'}`;

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setDraftLaunched(true);
  };

  return (
    <footer id="contact" className="border-t border-[#E5E5E0] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#18181B] text-balance">
              Let’s Work Together
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-[#52525B]">
              If you are looking for dependable administrative, customer, or sales support for your remote team or business, I would be glad to hear from you.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#ECECE7] pt-6">
              {/* Email */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#71717A]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-medium text-[#18181B] hover:text-[#0F766E] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5E5E0] bg-[#F8F8F6] px-3 py-1.5 text-xs font-medium text-[#27272A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#71717A]">Phone</p>
                    <a
                      href={PROFILE.phoneHref}
                      className="block truncate font-mono text-sm font-medium text-[#18181B] tabular-nums hover:text-[#0F766E] hover:underline"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5E5E0] bg-[#F8F8F6] px-3 py-1.5 text-xs font-medium text-[#27272A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#71717A]">LinkedIn</p>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-1.5 text-sm font-medium text-[#18181B] hover:text-[#0F766E] hover:underline"
                    >
                      <span className="truncate">{PROFILE.linkedinDisplay}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#71717A]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('linkedin', PROFILE.linkedinUrl)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5E5E0] bg-[#F8F8F6] px-3 py-1.5 text-xs font-medium text-[#27272A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  {copiedField === 'linkedin' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Email Draft Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeEmail}
              className="rounded-xl border border-[#E5E5E0] bg-[#F8F8F6] p-7 md:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-[#18181B]">
                Send a Quick Message
              </h3>
              <p className="mt-1.5 text-sm text-[#52525B]">
                Fill out a short note below to open an email draft addressed to {PROFILE.email}.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#3F3F46]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      setDraftLaunched(false);
                    }}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-lg border border-[#D4D4CE] bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-[#3F3F46]"
                  >
                    Company or Role (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={senderCompany}
                    onChange={(e) => {
                      setSenderCompany(e.target.value);
                      setDraftLaunched(false);
                    }}
                    placeholder="Remote Operations"
                    className="mt-1.5 w-full rounded-lg border border-[#D4D4CE] bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#3F3F46]"
                >
                  How Can I Help?
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={messageBody}
                  onChange={(e) => {
                    setMessageBody(e.target.value);
                    setDraftLaunched(false);
                  }}
                  placeholder="Share a brief note about the role, schedule, or support tasks you need."
                  className="mt-1.5 w-full rounded-lg border border-[#D4D4CE] bg-white px-3.5 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Open Email Draft
                </button>

                {draftLaunched && (
                  <p className="text-xs text-[#0F766E]">
                    Email draft opened. You can also copy {PROFILE.email} directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Legal / Anchor Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#ECECE7] pt-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            {PROFILE.name} <span aria-hidden="true">·</span> {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#18181B]">
              About
            </a>
            <a href="#services" className="hover:text-[#18181B]">
              Services
            </a>
            <a href="#experience" className="hover:text-[#18181B]">
              Experience
            </a>
            <a href="#samples" className="hover:text-[#18181B]">
              Samples
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
