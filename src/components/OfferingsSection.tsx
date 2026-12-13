import { Star } from 'lucide-react';
import { MEDIA_ASSETS, OFFER_PILLARS, VALUE_CARDS } from '../data/services';

function DottedCircleMotif({ color }: { color: string }) {
  const dots = Array.from({ length: 8 }, (_, idx) => {
    const angle = (idx * 45 * Math.PI) / 180;
    const cx = 24 + Math.cos(angle) * 14;
    const cy = 24 + Math.sin(angle) * 14;
    return { cx, cy, r: idx % 2 === 0 ? 3.5 : 2.8 };
  });

  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      className="mx-auto mb-4"
      aria-hidden="true"
    >
      {dots.map((dot, index) => (
        <circle key={index} cx={dot.cx} cy={dot.cy} r={dot.r} fill={color} />
      ))}
    </svg>
  );
}

export function OfferingsSection() {
  return (
    <section id="offerings" className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        {/* Emergency Service Provider -> What We Offer */}
        <div className="text-center max-w-[740px] mx-auto">
          <div className="text-sm font-semibold text-[#EEAF3E]">
            Emergency Service Provider
          </div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#00426B]">
            What We Offer
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {OFFER_PILLARS.map((pillar) => (
              <div key={pillar.id} className="flex flex-col items-center">
                <Star
                  className="h-7 w-7 fill-[#F2B035] text-[#F2B035] mb-3"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#0F172A]">{pillar.title}</h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed max-w-[36ch]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-sm sm:text-base text-[#475569] leading-relaxed">
            We take pride in our ability to transform a malfunctioning cooling or kitchen
            appliance into a smoothly operating home environment that supports your daily
            routine across Dubai.
          </p>
        </div>

        {/* Stacked / 3-Up Technician Action Photo Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <img
              src={MEDIA_ASSETS.acRepair}
              alt="Dubai Appliance Repairi technician measuring split AC refrigerant pressure with manifold gauge"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="px-4 py-3 text-xs font-semibold text-[#00426B]">
              Split &amp; Ducted AC Diagnostics
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <img
              src={MEDIA_ASSETS.fridgeWineCooler}
              alt="Technician servicing stainless-steel French-door refrigerator and built-in wine chiller"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="px-4 py-3 text-xs font-semibold text-[#00426B]">
              Fridge &amp; Wine Chiller Repair
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <img
              src={MEDIA_ASSETS.washerDishwasher}
              alt="Technician repairing front-load washing machine and built-in dishwasher"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="px-4 py-3 text-xs font-semibold text-[#00426B]">
              Washer &amp; Dishwasher Servicing
            </div>
          </div>
        </div>

        {/* Three Elevated White Value Cards with Dotted Circular Motifs */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VALUE_CARDS.map((card) => (
            <div
              key={card.id}
              className="rounded-xl bg-[#F8FAFC] border border-slate-100 p-8 text-center"
            >
              <DottedCircleMotif
                color={card.variant === 'dark' ? '#0F172A' : '#E58A2B'}
              />
              <h3 className="text-lg font-bold text-[#0F172A]">{card.title}</h3>
              <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tailored Solutions & Why Home/Kitchen Deserves the Best */}
        <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 gap-10 md:grid-cols-2 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold text-[#00426B]">
              Tailored Solutions for Unique Homes
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Every apartment and villa has its own cooling and appliance setup, and we believe
              in crafting fixes that last. When you choose Dubai Appliance Repairi, you choose a team
              that diagnoses the root fault before replacing a single component.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#00426B]">
              Why your home &amp; kitchen deserve the best?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Your kitchen and living spaces keep your daily life running smoothly. When a
              fridge loses cooling, a dishwasher leaks, or an AC blows warm air in 45°C heat,
              our rapid 45-minute dispatch restores comfort before groceries or plans are
              disrupted.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
