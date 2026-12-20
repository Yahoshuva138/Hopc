import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Language, PrayerEntry } from '../data/churchData';
import { PrayerForm } from './PrayerForm';

interface PrayerModalProps {
  isOpen: boolean;
  language: Language;
  entries: PrayerEntry[];
  onAddEntry: (entry: PrayerEntry) => void;
  onDeleteEntry: (id: string) => void;
  onClose: () => void;
}

export function PrayerModal({
  isOpen,
  language,
  entries,
  onAddEntry,
  onDeleteEntry,
  onClose,
}: PrayerModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isEn = language === 'en';

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1520]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prayer-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#E3DFD7] bg-[#FAF9F7] p-6 shadow-xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E3DFD7] pb-4">
          <div>
            <h2
              id="prayer-modal-title"
              className="font-serif text-2xl md:text-3xl font-medium text-[#141E2B]"
            >
              {isEn ? 'Share a Prayer Request' : 'ప్రార్థన విన్నపం పంచుకోండి'}
            </h2>
            <p className="mt-1 text-xs text-[#58606B]">
              {isEn
                ? 'House of Prayer Church · Huskur, Bengaluru'
                : 'హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ · హుస్కూరు, బెంగళూరు'}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close prayer request dialog' : 'డైలాగ్ మూసివేయండి'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#58606B] hover:bg-[#EFECE6] hover:text-[#141E2B] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          <PrayerForm
            language={language}
            entries={entries}
            onAddEntry={onAddEntry}
            onDeleteEntry={onDeleteEntry}
            idPrefix="modal-prayer"
          />
        </div>
      </div>
    </div>
  );
}
