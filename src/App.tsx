import { useCallback, useEffect, useState } from 'react';
import { CovenantAboutSection } from './components/CovenantAboutSection';
import { DailyVerseSection } from './components/DailyVerseSection';
import { Footer } from './components/Footer';
import { GatheringsSection } from './components/GatheringsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MessagesSection } from './components/MessagesSection';
import { PrayerModal } from './components/PrayerModal';
import { VisitSection } from './components/VisitSection';
import { WatchModal } from './components/WatchModal';
import type { Language, MediaItem, PrayerEntry } from './data/churchData';
import { loadPrayerEntries, savePrayerEntries } from './utils/church';

const LANGUAGE_STORAGE_KEY = 'hopc_bengaluru_lang_v3';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'te';
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return stored === 'kn' || stored === 'en' ? stored : 'te';
  });
  const [prayerEntries, setPrayerEntries] = useState<PrayerEntry[]>(() => loadPrayerEntries());
  const [isPrayerModalOpen, setIsPrayerModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<MediaItem | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage restrictions
    }
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    savePrayerEntries(prayerEntries);
  }, [prayerEntries]);

  const handleAddEntry = useCallback((entry: PrayerEntry) => {
    setPrayerEntries((prev) => [entry, ...prev]);
  }, []);

  const handleDeleteEntry = useCallback((id: string) => {
    setPrayerEntries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1E242B]">
      <Header
        language={language}
        onOpenPrayerModal={() => setIsPrayerModalOpen(true)}
      />

      <main>
        <HeroSection language={language} onLanguageChange={setLanguage} />
        <CovenantAboutSection language={language} />
        <DailyVerseSection language={language} />
        <GatheringsSection
          language={language}
          onOpenPrayerModal={() => setIsPrayerModalOpen(true)}
        />
        <MessagesSection
          language={language}
          onSelectVideo={(item) => setActiveVideo(item)}
        />
        <VisitSection
          language={language}
          entries={prayerEntries}
          onAddEntry={handleAddEntry}
          onDeleteEntry={handleDeleteEntry}
        />
      </main>

      <Footer
        language={language}
        onOpenPrayerModal={() => setIsPrayerModalOpen(true)}
      />

      <PrayerModal
        isOpen={isPrayerModalOpen}
        language={language}
        entries={prayerEntries}
        onAddEntry={handleAddEntry}
        onDeleteEntry={handleDeleteEntry}
        onClose={() => setIsPrayerModalOpen(false)}
      />

      <WatchModal
        item={activeVideo}
        language={language}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
