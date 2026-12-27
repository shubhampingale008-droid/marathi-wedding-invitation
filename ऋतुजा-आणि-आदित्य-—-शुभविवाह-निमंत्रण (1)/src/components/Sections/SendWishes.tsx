import {Send} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {ART, COUPLE, LINKS} from '../../data/wedding';

export function SendWishes() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName && !trimmedMessage) {
      setError('कृपया तुमचे नाव आणि शुभेच्छा संदेश लिहा.');
      return;
    }
    if (!trimmedName) {
      setError('कृपया तुमचे नाव लिहा.');
      return;
    }
    if (!trimmedMessage) {
      setError('कृपया वधू-वरांसाठी शुभेच्छा संदेश लिहा.');
      return;
    }

    setError('');
    const text = `सस्नेह शुभेच्छा!\n\nऋतुजा आणि आदित्य यांच्या शुभविवाहासाठी:\n"${trimmedMessage}"\n\n— ${trimmedName}`;
    const waUrl = `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(text)}`;

    // Open using temporary anchor click (avoid window.open)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="send-wishes"
      aria-label="शुभेच्छा पाठवा"
      className="paper-section relative flex min-h-[90svh] w-full flex-col items-center justify-center overflow-x-clip px-5 py-28 sm:py-32"
    >
      {/* Top-left and top-right rose watercolor florals */}
      <img
        src={ART.floralTlRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute top-0 left-0 w-[160px] sm:w-[220px] md:w-[270px]"
      />
      <img
        src={ART.floralTrRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute top-0 right-0 w-[160px] sm:w-[220px] md:w-[270px]"
      />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <p className="font-serif-mr text-[0.95rem] font-medium tracking-[0.06em] text-[#73561f]">
          {COUPLE.brideFirst} आणि {COUPLE.groomFirst} यांच्यासाठी
        </p>
        <h2 className="font-display mt-2 text-[2.3rem] leading-[1.22] text-[#3a2c15] sm:text-[2.75rem]">
          शुभेच्छा पाठवा
        </h2>
        <div className="gold-divider my-5 w-28" />

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-2 flex w-full flex-col gap-4 rounded-2xl border border-[#c9ab6f]/55 bg-[#fdf8ec]/92 p-6 text-left shadow-[0_14px_38px_rgba(58,44,21,0.08)] sm:p-8"
        >
          <div>
            <label htmlFor="wishes-name" className="mb-1.5 block text-[0.92rem] font-semibold text-[#3a2c15]">
              तुमचे नाव
            </label>
            <input
              id="wishes-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="तुमचे नाव"
              className="min-h-[48px] w-full rounded-xl border border-[#c9ab6f]/70 bg-[#fbf5e5] px-4 py-2.5 text-[0.98rem] text-[#2f301e] placeholder:text-[#574e36]/65 transition-colors focus:border-[#73561f] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="wishes-message"
              className="mb-1.5 block text-[0.92rem] font-semibold text-[#3a2c15]"
            >
              शुभेच्छा संदेश
            </label>
            <textarea
              id="wishes-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError('');
              }}
              placeholder="वधू-वरांसाठी शुभेच्छा संदेश लिहा"
              className="w-full resize-none rounded-xl border border-[#c9ab6f]/70 bg-[#fbf5e5] px-4 py-3 text-[0.98rem] leading-[1.6] text-[#2f301e] placeholder:text-[#574e36]/65 transition-colors focus:border-[#73561f] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-[0.88rem] font-medium text-[#8b2c2c]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-1 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3a2c15] px-6 py-3 text-[0.98rem] font-semibold text-[#fbf5e5] shadow-[0_8px_20px_rgba(58,44,21,0.16)] transition-colors duration-200 hover:bg-[#73561f]"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp वर शुभेच्छा पाठवा</span>
          </button>

          <p className="tabular-nums text-center text-[0.82rem] text-[#574e36]">
            {LINKS.whatsappDisplay} वर पाठवण्यासाठी WhatsApp उघडेल
          </p>
        </form>
      </div>
    </section>
  );
}
