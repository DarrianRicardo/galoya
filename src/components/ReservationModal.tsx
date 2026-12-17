import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, Minus, Plus, X } from 'lucide-react';
import { HIDEAWAY_HUTS } from '../data/galOyaData';
import {
  calculateReservationQuote, formatBookingReference, todayInSriLanka, validateReservation,
  type ReservationInput, type ReservationValidation,
} from '../utils/bookingLogic';
import { buildWhatsAppUrl, WhatsAppGlyph } from './WhatsAppButton';

const steps = ['Stay', 'Details', 'Review'];
const headings = ['Plan your stay', 'Your details', 'Review your stay'];
const counters = [
  ['adults', 'Adults', 1, 8],
  ['children', 'Children', 0, 6],
  ['hutsCount', 'Huts', 1, 5],
] as const;
const action = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#20372f] px-6 text-sm font-medium text-white hover:bg-[#385e50] cursor-pointer transition-colors';
const field = 'mt-2 block min-h-12 w-full min-w-0 rounded-lg border border-[#20372f]/25 bg-white/80 px-3 py-2 text-base font-normal text-[#20372f] outline-offset-2 focus:outline-2 focus:outline-[#46665b] aria-invalid:border-red-700';
const label = 'block min-w-0 text-sm font-medium';
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

function nextDay(date: string) {
  const day = new Date(date + 'T00:00:00Z');
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

interface ReservationProps {
  initialHutId?: string | null;
  onClose: () => void;
}

export function ReservationModal({ initialHutId, onClose }: ReservationProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<ReservationValidation['errors']>({});
  const [form, setForm] = useState<ReservationInput>({
    hutId: initialHutId || HIDEAWAY_HUTS[0].id,
    arrivalDate: '', departureDate: '', adults: 2, children: 0, hutsCount: 1,
    fullName: '', email: '', specialNotes: '',
  });

  useEffect(() => {
    const modal = dialog.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modal.showModal();
    return () => {
      modal.close();
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    if (dialog.current) dialog.current.scrollTop = 0;
  }, [step]);

  const hut = HIDEAWAY_HUTS.find(item => item.id === form.hutId) ?? HIDEAWAY_HUTS[0];
  const quote = calculateReservationQuote(form);
  const today = todayInSriLanka();
  const party = `${form.adults} adult${form.adults === 1 ? '' : 's'}, ${form.children} ${form.children === 1 ? 'child' : 'children'} · ${form.hutsCount} hut${form.hutsCount === 1 ? '' : 's'}`;
  const dates = quote.nights ? [form.arrivalDate, form.departureDate].map(d => dateFormat.format(new Date(d))).join(' – ') : '';
  const message = [
    'Gal Oya Paddy Huts · ' + formatBookingReference(form.fullName, form.arrivalDate),
    'Please confirm availability for ' + hut.title,
    dates, party, 'Estimated total USD ' + quote.totalUsd,
    form.fullName.trim(), form.email.trim(), form.specialNotes?.trim(),
  ].filter(Boolean).join('\n');

  function update(changes: Partial<ReservationInput>) {
    setForm({ ...form, ...changes });
    setErrors({});
  }

  function advance(event: FormEvent) {
    event.preventDefault();
    const issues = validateReservation(form).errors;
    if (step === 0) {
      delete issues.fullName;
      delete issues.email;
    }
    if (Object.keys(issues).length) {
      if (issues.arrivalDate || issues.departureDate || issues.hutsCount) setStep(0);
      setErrors(issues);
      requestAnimationFrame(() => dialog.current?.querySelector<HTMLElement>('[aria-invalid=true], [role=alert]')?.focus());
      return;
    }
    setStep(step + 1);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="reservation-heading"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      className="fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,960px)] max-w-none overflow-y-auto overscroll-contain rounded-2xl bg-[#faf9f5] text-[#20372f] shadow-2xl backdrop:bg-[#10261f]/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative grid md:grid-cols-[36%_1fr]">
        <button type="button" onClick={onClose} aria-label="Close reservation dialog"
          className="absolute top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-[#faf9f5] hover:bg-[#ecece4]">
          <X size={19} />
        </button>
        <aside className="relative isolate flex min-h-36 flex-col justify-end overflow-hidden bg-[#20372f] p-5 text-white md:min-h-[590px] md:p-8">
          <img src={hut.image} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#10241d] via-[#10241d]/45 to-transparent" />
          <p className="mb-3 text-[10px] font-semibold tracking-[0.22em] text-[#f4d9a2] uppercase">Gal Oya Paddy Huts</p>
          <h3 className="max-w-[90%] font-heading text-3xl leading-none md:text-4xl">{hut.title}</h3>
          <p className="mt-3 text-xs text-white/90">{hut.areaSqFt} sq ft · Up to {hut.maxGuests} guests per hut</p>
          <p className="mt-3 text-sm"><span className="font-heading text-2xl">${hut.nightlyRateUsd}</span> USD / night per hut</p>
        </aside>
        <div className="relative isolate flex min-w-0 flex-col p-5 sm:p-9 md:p-8 lg:p-12">
          <img src="/images/footer_botanical_frame.webp" alt="" className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-[0.07]" />
          <ol aria-label="Reservation steps" className="flex items-center gap-2 text-xs sm:gap-4 md:pr-7">
            {steps.map((name, i) => (
              <li key={name} aria-current={i === step ? 'step' : undefined}
                className={`flex items-center gap-1.5 ${i === step ? 'font-semibold' : 'text-[#536b61]'}`}>
                <span className={`grid size-6 place-items-center rounded-full border text-[11px] ${i <= step ? 'border-[#20372f] bg-[#20372f] text-white' : 'border-[#20372f]/30'}`}>
                  {i < step ? <Check size={13} /> : i + 1}
                </span>
                {name}
              </li>
            ))}
          </ol>
          <h2 id="reservation-heading" ref={heading} tabIndex={-1} className="my-6 font-heading text-4xl leading-none outline-none sm:text-5xl">{headings[step]}</h2>
          <form onSubmit={advance} noValidate className="flex grow flex-col gap-5">
            {step === 0 && <>
              <label className={label}>Choose your hut
                <select className={field} value={form.hutId} onChange={e => update({ hutId: e.target.value })}>
                  {HIDEAWAY_HUTS.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
                </select>
              </label>
              <div className="grid gap-3 min-[440px]:grid-cols-2">
                <label className={label}>Check-in
                  <input className={field} type="date" required min={today} value={form.arrivalDate}
                    aria-invalid={!!errors.arrivalDate}
                    onChange={e => update({ arrivalDate: e.target.value, departureDate: e.target.value >= form.departureDate ? '' : form.departureDate })} />
                </label>
                <label className={label}>Check-out
                  <input className={field} type="date" required min={nextDay(form.arrivalDate || today)} value={form.departureDate}
                    aria-invalid={!!errors.departureDate} onChange={e => update({ departureDate: e.target.value })} />
                </label>
              </div>
              <div className="grid gap-2 min-[430px]:grid-cols-3">
                {counters.map(([key, title, min, max]) => (
                  <div key={key} className="flex items-center justify-between min-[430px]:block">
                    <span className={label}>{title}</span>
                    <div className="mt-1 flex items-center justify-between rounded-lg border border-[#20372f]/20 bg-white/75">
                      {([-1, 1] as const).map(delta => (
                        <button key={delta} type="button" aria-label={`${delta < 0 ? 'Decrease' : 'Increase'} ${title.toLowerCase()}`}
                          disabled={delta < 0 ? form[key] <= min : form[key] >= max}
                          onClick={() => update({ [key]: form[key] + delta })}
                          className="grid h-11 w-10 cursor-pointer place-items-center rounded-lg hover:bg-[#edf0ea] disabled:cursor-default disabled:opacity-30 last-of-type:order-last">
                          {delta < 0 ? <Minus size={15} /> : <Plus size={15} />}
                        </button>
                      ))}
                      <output aria-label={title} className="min-w-5 text-center text-sm">{form[key]}</output>
                    </div>
                  </div>
                ))}
              </div>
            </>}
            {step === 1 && <>
              <label className={label}>Full name
                <input className={field} autoComplete="name" required value={form.fullName} aria-invalid={!!errors.fullName}
                  onChange={e => update({ fullName: e.target.value })} />
              </label>
              <label className={label}>Email address
                <input className={field} type="email" autoComplete="email" required value={form.email} aria-invalid={!!errors.email}
                  onChange={e => update({ email: e.target.value })} />
              </label>
              <label className={label}>Special requests (optional)
                <textarea className={field} rows={3} value={form.specialNotes} placeholder="Dietary needs, transfers or arrival time"
                  onChange={e => update({ specialNotes: e.target.value })} />
              </label>
            </>}
            {step === 2 && <div className="space-y-3 text-sm leading-relaxed wrap-anywhere">
              <p className="font-medium">{dates}<br />{party}</p>
              <p>{form.fullName}<br />{form.email}</p>
              {form.specialNotes && <p className="whitespace-pre-wrap">{form.specialNotes}</p>}
              <p className="rounded-lg bg-[#e8ede5] p-4">Press Send in WhatsApp to request these dates. Your stay is confirmed only when the hosts reply with confirmation.</p>
            </div>}
            {Object.keys(errors).length > 0 && <div role="alert" tabIndex={-1} className="text-sm text-red-800">
              {Object.values(errors).map(error => <p key={error}>{error}</p>)}
            </div>}
            <div aria-live="polite" className="mt-auto space-y-2 border-t border-[#20372f]/20 pt-4 text-sm">
              {quote.nights > 0 ? <>
                <p className="flex justify-between">{quote.nights} {quote.nights === 1 ? 'night' : 'nights'} × {form.hutsCount} {form.hutsCount === 1 ? 'hut' : 'huts'}<span>${quote.subtotalUsd}</span></p>
                <p className="flex justify-between">Village conservation (5%)<span>${quote.villageConservationFeeUsd}</span></p>
                <p className="flex items-center justify-between font-semibold">Estimated total<span className="font-heading text-2xl">USD ${quote.totalUsd}</span></p>
              </> : <p>Choose your dates to see the estimated total.</p>}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {step > 0 && <button type="button" className="flex min-h-11 cursor-pointer items-center gap-2 pr-2 text-sm" onClick={() => { setErrors({}); setStep(step - 1); }}><ArrowLeft size={16} /> Back</button>}
              {step === 2 ?
                <a className={action + ' grow'} href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer"><WhatsAppGlyph /> Continue to WhatsApp</a> :
                <button type="submit" className={action + ' grow'}>{step === 0 ? 'Continue to details' : 'Review stay'} <ArrowRight size={17} /></button>}
            </div>
            {step === 0 && <p className="text-center text-xs text-[#52665f]">No payment now. Our hosts confirm availability via WhatsApp.</p>}
          </form>
        </div>
      </div>
    </dialog>
  );
}
