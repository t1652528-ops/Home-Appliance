import { useState } from 'react';
import { BadgeCheck, Star } from 'lucide-react';
import {
  BUSINESS_NAME,
  GOOGLE_REVIEWS,
  buildWhatsAppUrl,
} from '../data/services';

function GoogleGMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function ProofSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Our Happy Customers (Google Review Cards) */}
      <section id="reviews" className="bg-white py-14 border-t border-slate-200">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00426B]">
              Our Happy Customers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475569]">
              Words of praise by our valuable customers across Dubai
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((review) => {
              const isExpanded = Boolean(expandedIds[review.id]);
              return (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white shrink-0"
                          style={{ backgroundColor: review.avatarBg }}
                          aria-hidden="true"
                        >
                          {review.initials}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#0F172A]">
                            {review.name}
                          </div>
                          <div className="text-xs text-[#64748B]">
                            {review.timeAgo} · {review.area}
                          </div>
                        </div>
                      </div>
                      <GoogleGMark />
                    </div>

                    {/* 5 Gold Stars + Verified Blue Badge */}
                    <div className="mt-4 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      ))}
                      <BadgeCheck
                        className="ml-1 h-4 w-4 fill-[#2563EB] text-white"
                        aria-label="Verified customer"
                      />
                    </div>

                    <p className="mt-3 text-sm text-[#1E293B] leading-relaxed">
                      {isExpanded ? review.fullQuote : review.shortQuote}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleExpand(review.id)}
                      className="text-xs font-semibold text-[#64748B] hover:text-[#00426B] cursor-pointer"
                    >
                      {isExpanded ? 'Show less' : 'Read more'}
                    </button>
                    <span className="text-[11px] font-medium text-[#00426B]">
                      {review.service}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Dubai Appliance Repairi */}
      <section id="about" className="bg-white py-14 border-t border-slate-200">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[680px] text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00426B]">
              About {BUSINESS_NAME}
            </h2>

            <p className="mt-6 text-sm sm:text-base text-[#334155] leading-relaxed">
              <a
                href={buildWhatsAppUrl(
                  'Hi Dubai Appliance Repairi, I would like to book an appliance or AC repair technician.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E58A2B] underline decoration-[#E58A2B] underline-offset-4"
              >
                {BUSINESS_NAME}
              </a>{' '}
              is a dedicated home appliance and cooling maintenance team serving villas and
              apartments across Dubai. With a commitment to reliability, quality workmanship,
              and transparent AED pricing, our mobile technicians resolve refrigerator, wine
              chiller, dishwasher, washing machine, and AC faults directly on site.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
