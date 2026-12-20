import { useState, type FormEvent } from 'react';
import { Check, Phone, Trash2 } from 'lucide-react';
import {
  CHURCH_INFO,
  pickText,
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
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [kind, setKind] = useState<RequestKind>('prayer');
  const [message, setMessage] = useState('');
  const [isConfidential, setIsConfidential] = useState(true);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [justSubmitted, setJustSubmitted] = useState<PrayerEntry | null>(null);
  const [showSaved, setShowSaved] = useState(false);

  const kindOptions: Array<{ value: RequestKind; label: string }> = [
    {
      value: 'prayer',
      label: pickText({ te: 'ప్రార్థన విన్నపం', kn: 'ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ', en: 'Prayer Request' }, language),
    },
    {
      value: 'visit',
      label: pickText({ te: 'సందర్శన సమాచారం', kn: 'ಭೇಟಿ ಮಾಹಿತಿ', en: 'Plan a Visit' }, language),
    },
    {
      value: 'testimony',
      label: pickText({ te: 'సాక్ష్యం / కృతజ్ఞత', kn: 'ಸಾಕ್ಷ್ಯ / ಕೃತಜ್ಞತೆ', en: 'Testimony' }, language),
    },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validatePrayerRequest(
      { name, contact, kind, message, isConfidential },
      language
    );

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
                {pickText(
                  {
                    te: `ధన్యవాదాలు, ${justSubmitted.name}. మీ విన్నపం భద్రపరచబడింది.`,
                    kn: `ಧನ್ಯವಾದಗಳು, ${justSubmitted.name}. ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಉಳಿಸಲಾಗಿದೆ.`,
                    en: `Thank you, ${justSubmitted.name}. Your note has been saved.`,
                  },
                  language
                )}
              </p>
              <p className="text-xs leading-relaxed text-[#3B424C]">
                {pickText(
                  {
                    te: 'ఇది ఈ పరికరంలో వ్యక్తిగతంగా భద్రపరచబడింది. తక్షణ ప్రార్థన లేదా సందర్శన వివరాల కోసం దయచేసి చర్చ్ కార్యాలయానికి ఫోన్ చేయండి.',
                    kn: 'ಇದನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಖಾಸಗಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ. ತಕ್ಷಣದ ಪ್ರಾರ್ಥನೆ ಅಥವಾ ಭೇಟಿಯ ವಿವರಗಳಿಗಾಗಿ ದಯವಿಟ್ಟು ಚರ್ಚ್ ಕಚೇರಿಗೆ ಕರೆ ಮಾಡಿ.',
                    en: 'Saved privately on this device. For immediate prayer or Sunday visit details, please call the church office.',
                  },
                  language
                )}
              </p>
              <a
                href={CHURCH_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A5F] hover:underline tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {pickText({ te: 'కాల్ చేయండి', kn: 'ಕರೆ ಮಾಡಿ', en: 'Call' }, language)}{' '}
                  {CHURCH_INFO.phoneDisplay}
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
            {pickText(
              {
                te: 'మేము మీకు ఎలా సహాయపడగలము?',
                kn: 'ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
                en: 'How can we help you?',
              },
              language
            )}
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
            {pickText({ te: 'మీ పేరు', kn: 'ನಿಮ್ಮ ಹೆಸರು', en: 'Your Name' }, language)}{' '}
            <span className="text-[#9A3412]">*</span>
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
            placeholder={pickText(
              {
                te: 'మీ పూర్తి పేరు వ్రాయండి',
                kn: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ಬರೆಯಿರಿ',
                en: 'Enter your full name',
              },
              language
            )}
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
            {pickText(
              {
                te: 'ఫోన్ లేదా ఇమెయిల్ (ఐచ్ఛికం)',
                kn: 'ಫೋನ್ ಅಥವಾ ಇಮೇಲ್ (ಐಚ್ಛಿಕ)',
                en: 'Phone or Email (Optional)',
              },
              language
            )}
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
            placeholder="+91 98765 43210"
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
              ? pickText(
                  {
                    te: 'మీరు ఎప్పుడు రావాలనుకుంటున్నారు?',
                    kn: 'ನೀವು ಯಾವಾಗ ಬರಲು ಬಯಸುತ್ತೀರಿ?',
                    en: 'When would you like to visit?',
                  },
                  language
                )
              : kind === 'testimony'
              ? pickText(
                  {
                    te: 'మీ సాక్ష్యాన్ని పంచుకోండి',
                    kn: 'ನಿಮ್ಮ ಸಾಕ್ಷ್ಯವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
                    en: 'Share your testimony',
                  },
                  language
                )
              : pickText(
                  { te: 'ప్రార్థన అవసరం', kn: 'ಪ್ರಾರ್ಥನಾ ಅಗತ್ಯ', en: 'Prayer Need' },
                  language
                )}{' '}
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
                ? pickText(
                    {
                      te: 'ఎంతమంది వస్తున్నారు లేదా ఏవైనా ప్రశ్నలు ఉంటే వ్రాయండి...',
                      kn: 'ಎಷ್ಟು ಜನರು ಬರುತ್ತಿದ್ದಾರೆ ಅಥವಾ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ ಬರೆಯಿರಿ...',
                      en: 'Share how many are coming or any questions...',
                    },
                    language
                  )
                : pickText(
                    {
                      te: 'మా సంఘం మీ కోసం ఎలా ప్రార్థించాలో వ్రాయండి...',
                      kn: 'ನಮ್ಮ ಸಭೆ ನಿಮಗಾಗಿ ಹೇಗೆ ಪ್ರಾರ್ಥಿಸಬೇಕೆಂದು ಬರೆಯಿರಿ...',
                      en: 'Share how our fellowship can pray for you...',
                    },
                    language
                  )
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
            {pickText(
              {
                te: 'ఈ విన్నపాన్ని పాస్టర్ ప్రార్థన కోసం మాత్రమే గోప్యంగా ఉంచండి',
                kn: 'ಈ ವಿನಂತಿಯನ್ನು ಪಾಸ್ಟರ್ ಪ್ರಾರ್ಥನೆಗಾಗಿ ಮಾತ್ರ ಗೌಪ್ಯವಾಗಿಡಿ',
                en: 'Keep this request private for pastoral prayer only',
              },
              language
            )}
          </span>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1E3A5F] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#162B47] transition-colors cursor-pointer"
          >
            {kind === 'visit'
              ? pickText(
                  { te: 'సందర్శన వివరాలు సేవ్ చేయండి', kn: 'ಭೇಟಿ ವಿವರ ಉಳಿಸಿ', en: 'Save Visit Note' },
                  language
                )
              : kind === 'testimony'
              ? pickText(
                  { te: 'సాక్ష్యం సేవ్ చేయండి', kn: 'ಸಾಕ್ಷ್ಯ ಉಳಿಸಿ', en: 'Save Testimony' },
                  language
                )
              : pickText(
                  { te: 'ప్రార్థన విన్నపం సేవ్ చేయండి', kn: 'ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ ಉಳಿಸಿ', en: 'Save Prayer Request' },
                  language
                )}
          </button>

          {entries.length > 0 && (
            <button
              type="button"
              aria-expanded={showSaved}
              onClick={() => setShowSaved((prev) => !prev)}
              className="text-xs font-medium text-[#1E3A5F] hover:underline tabular-nums cursor-pointer"
            >
              {showSaved
                ? pickText(
                    { te: 'సేవ్ చేసినవి దాచండి', kn: 'ಉಳಿಸಿದವುಗಳನ್ನು ಮರೆಮಾಡಿ', en: 'Hide Saved' },
                    language
                  )
                : pickText(
                    {
                      te: `సేవ్ చేసిన విన్నపాలు (${entries.length})`,
                      kn: `ಉಳಿಸಿದ ವಿನಂತಿಗಳು (${entries.length})`,
                      en: `Saved Notes (${entries.length})`,
                    },
                    language
                  )}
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
            {pickText(
              {
                te: 'ఈ పరికరంలో భద్రపరచినవి',
                kn: 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದವುಗಳು',
                en: 'Saved on this device',
              },
              language
            )}
          </p>
          <ul className="divide-y divide-[#E3DFD7]">
            {entries.map((entry) => (
              <li key={entry.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#58606B]">
                    <span className="font-semibold text-[#141E2B]">{entry.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {entry.kind === 'prayer'
                        ? pickText({ te: 'ప్రార్థన', kn: 'ಪ್ರಾರ್ಥನೆ', en: 'Prayer' }, language)
                        : entry.kind === 'visit'
                        ? pickText({ te: 'సందర్శన', kn: 'ಭೇಟಿ', en: 'Visit' }, language)
                        : pickText({ te: 'సాక్ష్యం', kn: 'ಸಾಕ್ಷ್ಯ', en: 'Testimony' }, language)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatEntryDate(entry.createdAt)}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#3B424C] break-words">{entry.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteEntry(entry.id)}
                  aria-label={pickText(
                    {
                      te: `${entry.name} విన్నపం తొలగించండి`,
                      kn: `${entry.name} ವಿನಂತಿ ಅಳಿಸಿ`,
                      en: `Delete note from ${entry.name}`,
                    },
                    language
                  )}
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
