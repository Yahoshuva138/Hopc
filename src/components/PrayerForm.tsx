import { useState, type FormEvent } from 'react';
import { Check, Phone, Trash2 } from 'lucide-react';
import {
  CHURCH_INFO,
  type Language,
  type PrayerEntry,
  type RequestKind,
} from '../data/churchData';
import {
  buildPrayerEntry,
  formatEntryDate,
  validatePrayerRequest,
  type ValidationErrors,
} from '../utils/church';

interface PrayerFormProps {
  language: Language;
  entries: PrayerEntry[];
  onAddEntry: (entry: PrayerEntry) => void;
  onDeleteEntry: (id: string) => void;
  idPrefix: string;
}

export function PrayerForm({
  language,
  entries,
  onAddEntry,
  onDeleteEntry,
  idPrefix,
}: PrayerFormProps) {
  const isEn = language === 'en';
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [kind, setKind] = useState<RequestKind>('prayer');
  const [message, setMessage] = useState('');
  const [isConfidential, setIsConfidential] = useState(true);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [justSubmitted, setJustSubmitted] = useState<PrayerEntry | null>(null);
  const [showSaved, setShowSaved] = useState(false);

  const kindOptions: Array<{ value: RequestKind; label: string }> = [
    { value: 'prayer', label: isEn ? 'Prayer Request' : 'ప్రార్థన విన్నపం' },
    { value: 'visit', label: isEn ? 'Plan a Visit' : 'సందర్శన సమాచారం' },
    { value: 'testimony', label: isEn ? 'Testimony' : 'సాక్ష్యం / కృతజ్ఞత' },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validatePrayerRequest({
      name,
      contact,
      kind,
      message,
      isConfidential,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setJustSubmitted(null);
      return;
    }

    const entry = buildPrayerEntry({
      name,
      contact,
      kind,
      message,
      isConfidential,
    });
    onAddEntry(entry);
    setJustSubmitted(entry);
    setErrors({});
    setName('');
    setContact('');
    setMessage('');
    setKind('prayer');
    setIsConfidential(true);
  };

  return (
    <div className="space-y-6">
      {justSubmitted && (
        <div
          role="status"
          className="rounded-md border border-[#1E3A5F]/25 bg-[#EFF3F8] p-4 text-sm text-[#141E2B]"
        >
          <div className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A5F]" aria-hidden="true" />
            <div className="space-y-2">
              <p className="font-semibold">
                {isEn
                  ? `Thank you, ${justSubmitted.name}. Your note has been saved.`
                  : `ధన్యవాదాలు, ${justSubmitted.name}. మీ విన్నపం భద్రపరచబడింది.`}
              </p>
              <p className="text-xs leading-relaxed text-[#3B424C]">
                {isEn
                  ? 'It is stored privately on this device. To share directly with the church office for immediate prayer or visit details, please call us.'
                  : 'ఇది ఈ పరికరంలో వ్యక్తిగతంగా భద్రపరచబడింది. తక్షణ ప్రార్థన లేదా సందర్శన వివరాల కోసం దయచేసి చర్చ్ కార్యాలయానికి ఫోన్ చేయండి.'}
              </p>
              <a
                href={CHURCH_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A5F] hover:underline tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isEn ? 'Call' : 'కాల్ చేయండి'} {CHURCH_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Request Type Segmented Control */}
        <fieldset>
          <legend className="text-xs font-semibold text-[#3B424C]">
            {isEn ? 'How can we serve you?' : 'మేము మీకు ఎలా సహాయపడగలము?'}
          </legend>
          <div className="mt-2 grid grid-cols-1 gap-1.5 rounded-lg bg-[#EFECE6] p-1 sm:grid-cols-3">
            {kindOptions.map((opt) => {
              const active = kind === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setKind(opt.value)}
                  className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#141E2B] shadow-xs'
                      : 'text-[#58606B] hover:text-[#141E2B]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Name Field */}
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-semibold text-[#3B424C]"
          >
            {isEn ? 'Your Name' : 'మీ పేరు'} <span className="text-[#9A3412]">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            placeholder={isEn ? 'Enter your full name' : 'మీ పూర్తి పేరు వ్రాయండి'}
            className={`mt-1.5 h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#1E242B] placeholder:text-[#868D96] focus:outline-none ${
              errors.name
                ? 'border-[#9A3412] focus:border-[#9A3412]'
                : 'border-[#D8D3C9] focus:border-[#1E3A5F]'
            }`}
          />
          {errors.name && (
            <p id={`${idPrefix}-name-error`} role="alert" className="mt-1.5 text-xs text-[#9A3412]">
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone or Email Field */}
        <div>
          <label
            htmlFor={`${idPrefix}-contact`}
            className="block text-xs font-semibold text-[#3B424C]"
          >
            {isEn ? 'Phone or Email (Optional)' : 'ఫోన్ లేదా ఇమెయిల్ (ఐచ్ఛికం)'}
          </label>
          <input
            id={`${idPrefix}-contact`}
            type="text"
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
            }}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? `${idPrefix}-contact-error` : undefined}
            placeholder={isEn ? '+91 98765 43210 or you@example.com' : '+91 98765 43210'}
            className={`mt-1.5 h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#1E242B] placeholder:text-[#868D96] focus:outline-none ${
              errors.contact
                ? 'border-[#9A3412] focus:border-[#9A3412]'
                : 'border-[#D8D3C9] focus:border-[#1E3A5F]'
            }`}
          />
          {errors.contact && (
            <p
              id={`${idPrefix}-contact-error`}
              role="alert"
              className="mt-1.5 text-xs text-[#9A3412]"
            >
              {errors.contact}
            </p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label
            htmlFor={`${idPrefix}-message`}
            className="block text-xs font-semibold text-[#3B424C]"
          >
            {kind === 'visit'
              ? isEn
                ? 'When would you like to visit?'
                : 'మీరు ఎప్పుడు రావాలనుకుంటున్నారు?'
              : kind === 'testimony'
              ? isEn
                ? 'Share your praise report'
                : 'మీ సాక్ష్యాన్ని పంచుకోండి'
              : isEn
              ? 'Prayer Request'
              : 'ప్రార్థన అవసరం'}{' '}
            <span className="text-[#9A3412]">*</span>
          </label>
          <textarea
            id={`${idPrefix}-message`}
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
            placeholder={
              kind === 'visit'
                ? isEn
                  ? 'Let us know how many are coming or any questions you have...'
                  : 'ఎంతమంది వస్తున్నారు లేదా ఏవైనా ప్రశ్నలు ఉంటే వ్రాయండి...'
                : isEn
                ? 'Write how our church family can pray for you...'
                : 'మా సంఘం మీ కోసం ఎలా ప్రార్థించాలో వ్రాయండి...'
            }
            className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1E242B] placeholder:text-[#868D96] focus:outline-none ${
              errors.message
                ? 'border-[#9A3412] focus:border-[#9A3412]'
                : 'border-[#D8D3C9] focus:border-[#1E3A5F]'
            }`}
          />
          {errors.message && (
            <p
              id={`${idPrefix}-message-error`}
              role="alert"
              className="mt-1.5 text-xs text-[#9A3412]"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Confidentiality Checkbox */}
        <label className="flex items-start gap-2.5 text-xs text-[#47505C] cursor-pointer">
          <input
            type="checkbox"
            checked={isConfidential}
            onChange={(e) => setIsConfidential(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#CFCAC0] accent-[#1E3A5F]"
          />
          <span>
            {isEn
              ? 'Keep this note private for pastoral prayer only'
              : 'ఈ విన్నపాన్ని పాస్టర్ ప్రార్థన కోసం మాత్రమే గోప్యంగా ఉంచండి'}
          </span>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1E3A5F] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#162B47] transition-colors cursor-pointer"
          >
            {kind === 'visit'
              ? isEn
                ? 'Save Visit Note'
                : 'సందర్శన వివరాలు సేవ్ చేయండి'
              : kind === 'testimony'
              ? isEn
                ? 'Save Testimony'
                : 'సాక్ష్యం సేవ్ చేయండి'
              : isEn
              ? 'Save Prayer Request'
              : 'ప్రార్థన విన్నపం సేవ్ చేయండి'}
          </button>

          {entries.length > 0 && (
            <button
              type="button"
              aria-expanded={showSaved}
              onClick={() => setShowSaved((prev) => !prev)}
              className="text-xs font-medium text-[#1E3A5F] hover:underline tabular-nums cursor-pointer"
            >
              {showSaved
                ? isEn
                  ? 'Hide saved notes'
                  : 'సేవ్ చేసినవి దాచండి'
                : isEn
                ? `Saved notes (${entries.length})`
                : `సేవ్ చేసిన విన్నపాలు (${entries.length})`}
            </button>
          )}
        </div>
      </form>

      {showSaved && entries.length > 0 && (
        <div
          data-testid="saved-prayer-list"
          className="border-t border-[#E3DFD7] pt-5 space-y-3"
        >
          <p className="text-xs font-semibold text-[#58606B]">
            {isEn ? 'Saved on this device' : 'ఈ పరికరంలో భద్రపరచినవి'}
          </p>
          <ul className="divide-y divide-[#E3DFD7]">
            {entries.map((entry) => (
              <li key={entry.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#58606B]">
                    <span className="font-semibold text-[#141E2B]">{entry.name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{entry.kind}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatEntryDate(entry.createdAt)}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#3B424C] break-words">{entry.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteEntry(entry.id)}
                  aria-label={`Remove note from ${entry.name}`}
                  className="shrink-0 rounded p-1.5 text-[#58606B] hover:bg-[#EFECE6] hover:text-[#9A3412] transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
