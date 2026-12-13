import { useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_NAME,
  CONTACT_EMAIL,
  DISPLAY_PHONE,
  TEL_HREF,
  buildWhatsAppUrl,
} from '../data/services';

interface MapSpot {
  id: string;
  label: string;
  eta: string;
  x: number;
  y: number;
}

const MAP_SPOTS: MapSpot[] = [
  { id: 'marina', label: 'Dubai Marina & JBR', eta: '30 min ETA', x: 140, y: 170 },
  { id: 'al-quoz', label: 'Al Quoz Dispatch Hub', eta: 'Base · 20 min', x: 290, y: 145 },
  { id: 'downtown', label: 'Downtown & Business Bay', eta: '35 min ETA', x: 375, y: 105 },
  { id: 'jvc', label: 'JVC & The Springs', eta: '40 min ETA', x: 245, y: 215 },
  { id: 'deira', label: 'Deira & Bur Dubai', eta: '40 min ETA', x: 475, y: 65 },
];

export function FaqFooterSection() {
  const [activeSpotId, setActiveSpotId] = useState<string>('al-quoz');
  const activeSpot = MAP_SPOTS.find((s) => s.id === activeSpotId) ?? MAP_SPOTS[1];

  const floatingWhatsappHref = buildWhatsAppUrl(
    `Hi Dubai Appliance Repairi, I need technician dispatch near ${activeSpot.label}.`
  );

  return (
    <>
      {/* Contact Us + Interactive Dubai Map + Location */}
      <section id="location" className="bg-white pt-12 pb-10 border-t border-slate-200">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            {/* Contact & Location Details */}
            <div className="md:col-span-5 space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Phone className="h-5 w-5 text-[#00A8E8]" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-[#00426B]">Contact Us</h2>
                </div>
                <div className="space-y-2 text-sm sm:text-base text-[#00426B] font-medium">
                  <div>
                    Tel:{' '}
                    <a
                      href={TEL_HREF}
                      className="font-mono-tabular hover:underline underline-offset-4"
                    >
                      {DISPLAY_PHONE}
                    </a>
                  </div>
                  <div>
                    WhatsApp:{' '}
                    <a
                      href={floatingWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-tabular text-[#0D9488] hover:underline underline-offset-4"
                    >
                      {DISPLAY_PHONE}
                    </a>
                  </div>
                  <div>
                    Email:{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="hover:underline underline-offset-4"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="h-5 w-5 text-[#00A8E8]" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-[#00426B]">Location</h2>
                </div>
                <div className="space-y-4 text-sm text-[#00426B] leading-relaxed">
                  <div>
                    <div className="font-bold">Dubai</div>
                    <p className="text-[#334155]">
                      Al Quoz Industrial Area 3, Near Al Khail Mall, Dubai, UAE
                    </p>
                  </div>
                  <div>
                    <div className="font-bold">Active Service Corridors</div>
                    <p className="text-[#334155]">
                      Dubai Marina, JBR, Palm Jumeirah, Downtown, Business Bay, JVC, Springs,
                      Arabian Ranches, Deira &amp; Bur Dubai
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Dubai Service Area Map Visual */}
            <div className="md:col-span-7">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#EEF3F7]">
                <svg
                  viewBox="0 0 600 260"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Dubai service coverage map centered on Al Quoz"
                >
                  {/* Stylized Dubai arterial corridors */}
                  <rect width="600" height="260" fill="#E8EEF4" />
                  <path
                    d="M0 120 Q200 115 350 90 T600 50"
                    stroke="#CBD5E1"
                    strokeWidth="22"
                    fill="none"
                  />
                  <path
                    d="M40 220 Q240 165 420 120 T600 85"
                    stroke="#FDE68A"
                    strokeWidth="6"
                    fill="none"
                  />
                  <path
                    d="M110 245 Q270 190 480 140"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    d="M0 145 Q120 155 210 135"
                    stroke="#BAE6FD"
                    strokeWidth="16"
                    fill="none"
                  />

                  {/* Road Labels */}
                  <text x="195" y="176" fill="#64748B" fontSize="10" fontWeight="600">
                    Sheikh Zayed Rd (E11)
                  </text>
                  <text x="345" y="160" fill="#64748B" fontSize="10" fontWeight="600">
                    Al Khail Rd (E44)
                  </text>

                  {/* Interactive Dispatch Pins */}
                  {MAP_SPOTS.map((spot) => {
                    const active = spot.id === activeSpot.id;
                    return (
                      <g
                        key={spot.id}
                        transform={`translate(${spot.x}, ${spot.y})`}
                        onClick={() => setActiveSpotId(spot.id)}
                        className="cursor-pointer"
                      >
                        <circle
                          r={active ? 14 : 10}
                          fill={active ? '#00426B' : '#0D9488'}
                          stroke="#FFFFFF"
                          strokeWidth="2.5"
                        />
                        <circle r="3.5" fill="#FFFFFF" />
                        <rect
                          x="-56"
                          y="-34"
                          width="112"
                          height="18"
                          rx="4"
                          fill={active ? '#00426B' : '#FFFFFF'}
                          stroke="#CBD5E1"
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="-22"
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="700"
                          fill={active ? '#FFFFFF' : '#0F172A'}
                        >
                          {spot.label.split(' &')[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="bg-white border-t border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-[#00426B]">
                      {activeSpot.label}
                    </div>
                    <div className="font-mono-tabular text-xs text-[#475569]">
                      {activeSpot.eta} · Tap pins to check arrival
                    </div>
                  </div>
                  <a
                    href={floatingWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#25D366] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1EBE5B] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Dispatch Here</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Centered Copyright Footer */}
          <div className="mt-12 pt-6 border-t border-slate-200 text-center pb-14 sm:pb-4">
            <p className="text-xs sm:text-sm text-[#00426B]">
              Copyright © 2026 {BUSINESS_NAME}. All Rights Reserved.
            </p>
          </div>
        </div>
      </section>

      {/* Compact Sticky Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(
          'Hi Dubai Appliance Repairi, I need AC, Fridge, or Home Appliance repair in Dubai.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Dubai Appliance Repairi"
        className="fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 rounded-md bg-[#25D366] px-4 text-sm font-semibold text-white shadow-lg hover:bg-[#1EBE5B] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00426B]"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Chat on WhatsApp</span>
      </a>
    </>
  );
}
