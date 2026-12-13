import {
  AirVent,
  Disc,
  Fan,
  MessageCircle,
  Refrigerator,
  Star,
  Utensils,
  Wine,
} from 'lucide-react';
import {
  CALLOUT_HIGHLIGHTS,
  CORE_SERVICES,
  CoreServiceTile,
  MEDIA_ASSETS,
  buildWhatsAppUrl,
} from '../data/services';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function renderServiceIcon(iconKey: CoreServiceTile['iconKey']) {
  const iconClass = 'h-11 w-11 text-[#E58A2B]';
  switch (iconKey) {
    case 'fridge':
      return <Refrigerator className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'wine':
      return <Wine className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'dishwasher':
      return <Utensils className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'washer':
      return <Disc className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'ac':
      return <AirVent className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'duct':
      return <Fan className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const quickWhatsappHref = buildWhatsAppUrl(
    'Hi Dubai Appliance Repairi, I need AC, Fridge, or Home Appliance repair in Dubai.'
  );

  return (
    <section id="services" className="bg-white">
      {/* 24/7 Callout Services Block */}
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 pt-14 pb-12 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
          24/7 Callout Services
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-[54ch] mx-auto leading-relaxed">
          We offer cooling and appliance solutions 24/7, ready to assist you across Dubai
          whenever you need us.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2">
          {CALLOUT_HIGHLIGHTS.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <Star
                className="h-7 w-7 fill-[#F2B035] text-[#F2B035] mb-3"
                aria-hidden="true"
              />
              <h3 className="text-lg font-bold text-[#0F172A] max-w-[26ch] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#475569] max-w-[36ch] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Other Services Orange Line-Icon Grid */}
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 pt-4 pb-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#00426B] text-center mb-10">
          Our Services
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col items-start justify-between p-6 border border-slate-100 rounded-xl bg-white shadow-xs hover:border-[#E58A2B]/60 transition-colors duration-150"
            >
              <div>
                <div className="mb-4">{renderServiceIcon(service.iconKey)}</div>
                <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                  {service.title}
                </h3>
                <div className="mt-1 font-mono-tabular text-xs font-semibold text-[#00426B]">
                  {service.priceTag}
                </div>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 w-full flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="text-xs font-semibold text-[#00426B] hover:text-[#E58A2B] underline underline-offset-4 cursor-pointer"
                >
                  Request Callback
                </button>
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1EBE5B] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cool Ice-Blue Contact Band + Dark Blue CTA Card */}
      <div className="bg-[#F2F6FA] py-14">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00426B]">
            Contact Us or Submit the Form
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-[52ch] mx-auto leading-relaxed">
            Need assistance or have questions? We&apos;re here to help! Reach out to us directly
            or fill out the form above, and we&apos;ll respond promptly.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact-form"
              className="inline-flex min-h-[48px] min-w-[200px] items-center justify-center rounded-md bg-[#EEAF3E] px-6 py-3 text-base font-semibold text-white hover:bg-[#DC9B28] transition-colors duration-150"
            >
              Contact Now
            </a>
            <a
              href={quickWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] min-w-[220px] items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3 text-base font-semibold text-white hover:bg-[#1EBE5B] transition-colors duration-150"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Dark Navy Photo Banner Card matching H&G */}
          <div className="mt-12 relative overflow-hidden rounded-xl bg-[#0D2C6E] px-6 py-12 text-center text-white shadow-sm">
            <img
              src={MEDIA_ASSETS.oemParts}
              alt="Diagnostic tools and OEM appliance parts"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="relative z-10 max-w-[44ch] mx-auto">
              <h3 className="text-xl sm:text-2xl font-bold leading-snug text-white">
                Are you ready to restore your AC &amp; home appliance comfort?
              </h3>
              <div className="mt-6">
                <a
                  href="#contact-form"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#EEAF3E] px-7 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-[#DC9B28] transition-colors duration-150"
                >
                  Contact Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
