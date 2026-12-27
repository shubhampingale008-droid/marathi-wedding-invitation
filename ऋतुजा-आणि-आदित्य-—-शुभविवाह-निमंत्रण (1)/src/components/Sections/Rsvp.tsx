import {Check, Copy, Phone} from 'lucide-react';
import {useState} from 'react';
import {ART, RSVP_CONTACTS} from '../../data/wedding';

export function Rsvp() {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopy = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      window.setTimeout(() => {
        setCopiedPhone((current) => (current === phone ? null : current));
      }, 2200);
    } catch {
      // Fallback copy method without alerts
      const input = document.createElement('textarea');
      input.value = phone;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand('copy');
        setCopiedPhone(phone);
        window.setTimeout(() => {
          setCopiedPhone((current) => (current === phone ? null : current));
        }, 2200);
      } finally {
        document.body.removeChild(input);
      }
    }
  };

  return (
    <section
      id="rsvp"
      aria-label="संपर्क"
      className="paper-section relative flex min-h-[96svh] w-full flex-col items-center justify-center overflow-x-clip px-5 py-28 sm:py-32"
    >
      {/* Top-right rose watercolor floral */}
      <img
        src={ART.floralTrRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute top-0 right-0 w-[170px] sm:w-[230px] md:w-[285px]"
      />

      {/* Bottom-left rose watercolor floral */}
      <img
        src={ART.floralBlRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute bottom-0 left-0 w-[190px] sm:w-[260px] md:w-[325px]"
      />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <p className="max-w-md font-serif-mr text-[1.04rem] leading-[1.8] italic text-[#433f2b] sm:text-[1.14rem]">
          आपल्या उपस्थितीने विवाह सोहळ्याचा आनंद द्विगुणित होईल. या मंगल प्रसंगी आपले सहर्ष स्वागत!
        </p>

        <div className="gold-divider my-6 w-28" />

        <h2 className="font-display text-[2.4rem] leading-[1.2] text-[#3a2c15] sm:text-[2.85rem]">
          संपर्क
        </h2>

        <ul className="mt-7 flex w-full flex-col divide-y divide-[#c9ab6f]/45 border-y border-[#c9ab6f]/45 bg-[#fdf8ec]/75 backdrop-blur-[2px]">
          {RSVP_CONTACTS.map((contact) => {
            const isCopied = copiedPhone === contact.phoneDisplay;
            return (
              <li
                key={contact.phoneDisplay}
                className="flex flex-col items-center justify-between gap-2.5 px-5 py-5 sm:flex-row sm:text-left"
              >
                <div>
                  <p className="font-serif-mr text-[1.14rem] font-semibold text-[#3a2c15]">
                    {contact.name}
                  </p>
                  <p className="text-[0.88rem] text-[#574e36]">{contact.relation}</p>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={contact.telHref}
                    className="tabular-nums inline-flex min-h-[40px] items-center gap-1.5 text-[0.98rem] font-semibold text-[#3a2c15] transition-colors hover:text-[#73561f]"
                  >
                    <Phone className="h-4 w-4 text-[#9e7d3b]" aria-hidden="true" />
                    <span>{contact.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => void handleCopy(contact.phoneDisplay)}
                    aria-label={`${contact.name} यांचा फोन नंबर कॉपी करा`}
                    className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.82rem] font-medium whitespace-nowrap transition-colors duration-200 ${
                      isCopied
                        ? 'border-[#5a6d36] bg-[#eef3e3] text-[#2f3b18]'
                        : 'border-[#c9ab6f]/80 bg-[#fbf5e5] text-[#433f2b] hover:border-[#73561f] hover:text-[#3a2c15]'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>कॉपी झाले</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>कॉपी</span>
                      </>
                    )}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
