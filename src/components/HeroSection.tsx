import { FormEvent, useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import {
  CORE_SERVICES,
  DISPLAY_PHONE,
  DUBAI_AREAS,
  MEDIA_ASSETS,
  TEL_HREF,
  buildWhatsAppUrl,
} from '../data/services';

interface HeroSectionProps {
  preselectedService: string;
}

export function HeroSection({ preselectedService }: HeroSectionProps) {
  const [fullName, setFullName] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(
    preselectedService || CORE_SERVICES[0].title
  );
  const [area, setArea] = useState(DUBAI_AREAS[0]);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceNeeded(preselectedService);
      setSubmittedSummary(null);
    }
  }, [preselectedService]);

  const heroWhatsappHref = buildWhatsAppUrl(
    'Hi Dubai Appliance Repairi, I need urgent AC, Fridge, or Home Appliance repair in Dubai.'
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!trimmedPhone || trimmedPhone.length < 7) {
      setErrorMsg('Please enter a valid UAE phone or WhatsApp number.');
      return;
    }

    const summaryText = `Hi Dubai Appliance Repairi, I am ${trimmedName} in ${area}. Service needed: ${serviceNeeded}. Contact: ${trimmedPhone}.${
      message.trim() ? ` Issue details: ${message.trim()}` : ''
    }`;
    setSubmittedSummary(summaryText);
  };

  return (
    <section id="top" className="bg-white">
      {/* Full-Bleed Dark Navy Skyline Backdrop Hero */}
      <div className="relative overflow-hidden bg-[#0A2540]">
        <img
          src={MEDIA_ASSETS.coverageVan}
          alt="Dubai skyline and service corridor"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#07263E]/85 via-[#07263E]/80 to-[#051B2E]/92"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 text-white">
              <h1
                className="font-bold tracking-tight leading-[1.14] mb-5"
                style={{
                  fontSize: 'clamp(2.15rem, 4vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                Home Appliance, AC &amp; Fridge Repair Services in Dubai
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-[54ch] mb-8">
                At Dubai Appliance Repairi, we specialize in Fridge, Wine Chiller, Dishwasher, Washing
                Machine, and Air Conditioning repair across Dubai. Fast same-day dispatch,
                genuine OEM parts, and a 90-day written warranty ensuring your home runs smoothly.
              </p>

              {/* Two Orange Line-Icon Stat Highlights matching H&G Hero */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 max-w-lg">
                <div className="flex items-start gap-3.5">
                  <Clock
                    className="h-9 w-9 text-[#E58A2B] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-bold leading-none text-white">
                      45 Min
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 mt-1.5">
                      Emergency Van Dispatch
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Briefcase
                    className="h-9 w-9 text-[#E58A2B] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-bold leading-none text-white">
                      90 Days
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 mt-1.5">
                      Parts &amp; Labor Warranty
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={heroWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#25D366] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#1EBE5B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={TEL_HREF}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/40 bg-white/10 px-5 py-3 text-base font-semibold text-white hover:bg-white/20 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#EEAF3E]" aria-hidden="true" />
                  <span className="font-mono-tabular">{DISPLAY_PHONE}</span>
                </a>
              </div>
            </div>

            {/* Right Visual on Desktop: Crisp Technician Photo */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/20 bg-[#003152] shadow-lg">
                <img
                  src={MEDIA_ASSETS.heroTechnician}
                  alt="Dubai Appliance Repairi technician inspecting a split air conditioner inside a Dubai apartment"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping White "Get in Touch" Form Sheet */}
      <div id="contact-form" className="relative z-10 -mt-8 rounded-t-3xl bg-white pt-8 pb-12 border-b border-slate-200">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00426B]">Get in Touch</h2>
            <p className="mt-1.5 text-sm text-[#475569]">
              Your details stay private. Required fields are marked * — we confirm Dubai arrival
              within minutes.
            </p>
          </div>

          {submittedSummary ? (
            <div className="rounded-xl border border-[#25D366]/40 bg-[#F0FDF4] p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <h3 className="text-base font-bold text-[#0F172A]">
                    Request Ready for Dispatch
                  </h3>
                  <p className="mt-1 text-sm text-[#334155]">
                    Tap below to send your pre-filled service request straight to our Dubai
                    technician team on WhatsApp, or call{' '}
                    <a href={TEL_HREF} className="font-mono-tabular font-semibold underline">
                      {DISPLAY_PHONE}
                    </a>
                    .
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1EBE5B] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="inline-flex min-h-[44px] items-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#334155] hover:text-[#0F172A]"
                    >
                      Edit Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-name" className="sr-only">
                    Full Name
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name *"
                    className="w-full min-h-[46px] rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#00426B] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="lead-phone" className="sr-only">
                    Phone Number
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number *"
                    className="w-full min-h-[46px] rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#00426B] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="lead-service" className="sr-only">
                    Appliance or Service Needed
                  </label>
                  <select
                    id="lead-service"
                    value={serviceNeeded}
                    onChange={(e) => setServiceNeeded(e.target.value)}
                    className="w-full min-h-[46px] rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#00426B] focus:outline-none"
                  >
                    {CORE_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lead-area" className="sr-only">
                    Dubai Community Area
                  </label>
                  <select
                    id="lead-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full min-h-[46px] rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#00426B] focus:outline-none"
                  >
                    {DUBAI_AREAS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="lead-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="lead-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message (e.g. LG fridge not cooling, split AC leaking water...)"
                  className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#00426B] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#EEAF3E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#DC9B28] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00426B]"
                >
                  Send Message
                </button>
                <span className="text-xs text-[#475569]">
                  AED 120 inspection fee waived when you approve repair.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
