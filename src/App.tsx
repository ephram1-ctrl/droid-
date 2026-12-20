import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Cable,
  CloudCog,
  Download,
  ExternalLink,
  FlaskConical,
  Grid3X3,
  Home,
  KeyRound,
  Lock,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  ALL_GUIDES,
  ANDROID_VERSIONS,
  ASSETS,
  MANUFACTURERS,
  OFFICIAL_URLS,
  PRIMARY_CATEGORY_CARDS,
  VERIFIED_DATE,
} from './data/recoveryCatalog';
import type {
  ActiveScreen,
  RecoveryGuide,
  ThemeMode,
  UserPreferences,
} from './types/recovery';
import {
  FactoryResetModal,
  MediaFrame,
  OnboardingView,
  SafetyBanner,
  StateEmpty,
} from './components/SafetyComponents';
import { GuideViewer } from './components/GuideViewer';
import { CableGuideView } from './components/CableGuideView';
import { SourceExplorerView } from './components/SourceExplorerView';
import { ResearchLabView } from './components/ResearchLabView';

const STORAGE_KEYS = {
  prefs: 'droidrescue_prefs_v1',
  bookmarks: 'droidrescue_bookmarks_v1',
  progress: 'droidrescue_progress_v1',
};

const DEFAULT_PREFS: UserPreferences = {
  hasCompletedOnboarding: false,
  themeMode: 'dark',
  largeText: false,
  reducedMotion: false,
  language: 'en',
  selectedManufacturerId: 'samsung',
  selectedModelFamily: '',
  selectedAndroidVersion: 'Android 14',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [prefs, setPrefs] = useState<UserPreferences>(() =>
    readJson<UserPreferences>(STORAGE_KEYS.prefs, DEFAULT_PREFS)
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.bookmarks, ['core-pin', 'core-cable'])
  );
  const [progressMap, setProgressMap] = useState<Record<string, number[]>>(() =>
    readJson<Record<string, number[]>>(STORAGE_KEYS.progress, {})
  );

  const [screen, setScreen] = useState<ActiveScreen>('home');
  const [previousScreen, setPreviousScreen] = useState<ActiveScreen>('home');
  const [activeGuideId, setActiveGuideId] = useState<string>('core-pin');
  const [searchQuery, setSearchQuery] = useState('');
  const [manufacturerFilter, setManufacturerFilter] = useState('all');
  const [showResetModal, setShowResetModal] = useState(false);

  // Persist harmless local state
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [prefs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progressMap));
    } catch {
      // Ignore storage errors
    }
  }, [progressMap]);

  // Apply Tailwind v4 dark class & accessibility modes on <html>
  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = () => {
      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
      const shouldBeDark =
        prefs.themeMode === 'dark' || (prefs.themeMode === 'system' && prefersDark);
      root.classList.toggle('dark', shouldBeDark);
    };
    applyTheme();
    root.classList.toggle('large-text-mode', prefs.largeText);
    root.classList.toggle('reduce-motion', prefs.reducedMotion);

    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (prefs.themeMode === 'system' && media) {
      media.addEventListener('change', applyTheme);
      return () => media.removeEventListener('change', applyTheme);
    }
  }, [prefs.themeMode, prefs.largeText, prefs.reducedMotion]);

  const navigateTo = (next: ActiveScreen) => {
    setPreviousScreen(screen);
    setScreen(next);
    window.scrollTo({ top: 0, behavior: prefs.reducedMotion ? 'auto' : 'smooth' });
  };

  const openGuide = (guideId: string) => {
    if (guideId === 'core-reset') {
      setShowResetModal(true);
      return;
    }
    setActiveGuideId(guideId);
    setPreviousScreen(screen);
    setScreen('guide');
    window.scrollTo({ top: 0, behavior: prefs.reducedMotion ? 'auto' : 'smooth' });
  };

  const confirmOpenResetGuide = () => {
    setShowResetModal(false);
    setActiveGuideId('core-reset');
    setPreviousScreen(screen);
    setScreen('guide');
    window.scrollTo({ top: 0, behavior: prefs.reducedMotion ? 'auto' : 'smooth' });
  };

  const toggleBookmark = (guideId: string) => {
    setBookmarks((prev) =>
      prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [guideId, ...prev]
    );
  };

  const toggleStep = (guideId: string, stepOrder: number) => {
    setProgressMap((prev) => {
      const current = prev[guideId] ?? [];
      const updated = current.includes(stepOrder)
        ? current.filter((n) => n !== stepOrder)
        : [...current, stepOrder];
      return { ...prev, [guideId]: updated };
    });
  };

  const activeGuide: RecoveryGuide =
    ALL_GUIDES.find((g) => g.id === activeGuideId) ?? ALL_GUIDES[0];

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_GUIDES.filter((g) => {
      const matchesBrand =
        manufacturerFilter === 'all' ||
        g.manufacturerId === manufacturerFilter ||
        g.manufacturerId === 'all';
      const matchesQuery =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.manufacturerName.toLowerCase().includes(q) ||
        g.modelFamily.toLowerCase().includes(q) ||
        g.supportedAndroidVersions.toLowerCase().includes(q) ||
        g.categoryLabel.toLowerCase().includes(q);
      return matchesBrand && matchesQuery;
    });
  }, [searchQuery, manufacturerFilter]);

  const savedGuides = useMemo(
    () => ALL_GUIDES.filter((g) => bookmarks.includes(g.id)),
    [bookmarks]
  );

  const selectedMfg =
    MANUFACTURERS.find((m) => m.id === prefs.selectedManufacturerId) ?? MANUFACTURERS[0];

  if (!prefs.hasCompletedOnboarding) {
    return (
      <OnboardingView
        onDismiss={() => setPrefs((p) => ({ ...p, hasCompletedOnboarding: true }))}
      />
    );
  }

  const desktopNav: Array<{ id: ActiveScreen; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'research', label: 'Research Lab' },
    { id: 'devices', label: 'Devices' },
    { id: 'cable', label: 'Cable Guide' },
    { id: 'source', label: 'Source Code' },
  ];

  const categoryIcon = (id: string) => {
    switch (id) {
      case 'core-pin':
        return <KeyRound className="h-5 w-5" />;
      case 'core-pattern':
        return <Grid3X3 className="h-5 w-5" />;
      case 'core-password':
        return <Lock className="h-5 w-5" />;
      default:
        return <CloudCog className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#071120] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Desktop & Mobile Top Bar — strict 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-[#1a2f4d] bg-white/90 dark:bg-[#071120]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0"
          >
            DroidRescue
          </button>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium"
            aria-label="Primary navigation"
          >
            {desktopNav.map((item) => {
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-sky-700 dark:text-cyan-400 underline underline-offset-8 decoration-2'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="/downloads/DroidRescue-v1.0-android-source.zip"
              download="DroidRescue-v1.0-android-source.zip"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Download ZIP
            </a>
          </div>
        </div>
      </header>

      <FactoryResetModal
        open={showResetModal}
        onCancel={() => setShowResetModal(false)}
        onConfirm={confirmOpenResetGuide}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 pb-24 md:pb-14">
        {screen === 'home' && (
          <div className="space-y-10">
            {/* Hero Split */}
            <section className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                <p className="text-xs sm:text-sm font-medium text-sky-700 dark:text-cyan-400">
                  Recover Access. Restore Control. · Version 1.0
                </p>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-slate-900 dark:text-white text-balance leading-[1.1]">
                  Android recovery guidance you can trust
                </h1>
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                  Step-by-step help for legitimate owners facing a forgotten PIN, pattern, password, Google Account lockout, or factory reset — completely offline with zero credential collection.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigateTo('research')}
                    className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    <FlaskConical className="h-4 w-4" />
                    Open Research Lab
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('devices')}
                    className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
                  >
                    <Smartphone className="h-4 w-4" />
                    Select Device
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200 dark:border-[#1e3556] bg-[#071120] min-h-[240px] cyan-edge-glow">
                <MediaFrame
                  src={ASSETS.hero}
                  alt="Protected Android smartphone surrounded by translucent cyan recovery shield rings"
                  fallbackTitle="DroidRescue Recovery Assistant"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            {/* Primary 4 Recovery Categories */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                  Recovery categories
                </h2>
                <button
                  type="button"
                  onClick={() => navigateTo('search')}
                  className="text-sm font-medium text-sky-700 dark:text-cyan-400 hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Browse all {ALL_GUIDES.length} guides
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PRIMARY_CATEGORY_CARDS.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openGuide(card.id)}
                    className="group text-left rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] hover:border-sky-400 dark:hover:border-cyan-400/50 p-5 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="h-10 w-10 rounded-xl bg-sky-50 dark:bg-[#132a47] text-sky-600 dark:text-cyan-400 flex items-center justify-center">
                        {categoryIcon(card.id)}
                      </div>
                      <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {card.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 dark:text-cyan-400">
                      Open guide
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Secondary Key Workflows: Factory Reset Prep & Phone-to-Phone Cable */}
            <section className="grid lg:grid-cols-2 gap-6 items-stretch">
              <div className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] overflow-hidden flex flex-col">
                <div className="h-44 sm:h-48 overflow-hidden bg-[#0b1629]">
                  <MediaFrame
                    src={ASSETS.reset}
                    alt="Smartphone illustrating backup safety and factory reset protection"
                    fallbackTitle="Factory Reset Preparation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                      Warning & preparation required
                    </p>
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                      Factory Reset & Post-Reset Setup
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Review permanent local data-loss warnings, backup checks, and Factory Reset Protection (FRP) ownership rules before erasing a device.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openGuide('core-reset')}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Factory Reset Guide
                    </button>
                    <button
                      type="button"
                      onClick={() => openGuide('core-post-reset')}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
                    >
                      Post-Reset Setup
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] overflow-hidden flex flex-col">
                <div className="h-44 sm:h-48 overflow-hidden bg-[#0b1629]">
                  <MediaFrame
                    src={ASSETS.cable}
                    alt="Two Android phones connected via USB-C cable"
                    fallbackTitle="Phone-to-Phone Cable Guide"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-sky-700 dark:text-cyan-400">
                      Honest technical limits
                    </p>
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                      Phone-to-Phone Cable Guide
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      A USB-C cable cannot bypass Android locks — learn exactly when it can help (emergency power, broken-screen OTG keyboard with known PIN, and post-reset transfer).
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('cable')}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <Cable className="h-4 w-4" />
                      Read Cable Reality
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('source')}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
                    >
                      View Android Source
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Utility Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 border-t border-slate-200 dark:border-[#1e3556] pt-6">
              <button
                type="button"
                onClick={() => navigateTo('bookmarks')}
                className="text-left p-4 rounded-xl bg-white dark:bg-[#0d1b30] border border-slate-200 dark:border-[#1e3556] hover:border-sky-400 dark:hover:border-cyan-400/40 transition-colors"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">Saved guides</p>
                <p className="font-display font-bold text-2xl tabular-nums mt-0.5">
                  {savedGuides.length}
                </p>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('offline')}
                className="text-left p-4 rounded-xl bg-white dark:bg-[#0d1b30] border border-slate-200 dark:border-[#1e3556] hover:border-sky-400 dark:hover:border-cyan-400/40 transition-colors"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">Offline library</p>
                <p className="font-display font-bold text-2xl tabular-nums mt-0.5">
                  {ALL_GUIDES.length}
                </p>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('devices')}
                className="text-left p-4 rounded-xl bg-white dark:bg-[#0d1b30] border border-slate-200 dark:border-[#1e3556] hover:border-sky-400 dark:hover:border-cyan-400/40 transition-colors"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">Manufacturers</p>
                <p className="font-display font-bold text-2xl tabular-nums mt-0.5">
                  {MANUFACTURERS.length}
                </p>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('settings')}
                className="text-left p-4 rounded-xl bg-white dark:bg-[#0d1b30] border border-slate-200 dark:border-[#1e3556] hover:border-sky-400 dark:hover:border-cyan-400/40 transition-colors"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">Last verified</p>
                <p className="font-mono font-semibold text-base tabular-nums mt-1.5">
                  {VERIFIED_DATE}
                </p>
              </button>
            </section>
          </div>
        )}

        {screen === 'devices' && (
          <div className="space-y-8">
            <header className="space-y-2 max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-sky-700 dark:text-cyan-400">
                Device Compatibility Catalog
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
                Identify your Android device
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                Choose your manufacturer, optional model name, and Android version to open the right official recovery portal and review verification caveats.
              </p>
            </header>

            <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 grid md:grid-cols-3 gap-5">
              <label className="space-y-1.5 block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Manufacturer
                </span>
                <select
                  value={prefs.selectedManufacturerId}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, selectedManufacturerId: e.target.value }))
                  }
                  className="w-full min-h-[46px] px-3 rounded-xl bg-slate-100 dark:bg-[#11223b] border border-slate-300 dark:border-[#233b5e] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400"
                >
                  {MANUFACTURERS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5 block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Model family (optional)
                </span>
                <input
                  type="text"
                  value={prefs.selectedModelFamily}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, selectedModelFamily: e.target.value }))
                  }
                  placeholder={`e.g. ${selectedMfg.modelFamilies.split(',')[0]}`}
                  className="w-full min-h-[46px] px-3 rounded-xl bg-slate-100 dark:bg-[#11223b] border border-slate-300 dark:border-[#233b5e] text-sm text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Android version
                </span>
                <select
                  value={prefs.selectedAndroidVersion}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, selectedAndroidVersion: e.target.value }))
                  }
                  className="w-full min-h-[46px] px-3 rounded-xl bg-slate-100 dark:bg-[#11223b] border border-slate-300 dark:border-[#233b5e] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400"
                >
                  {ANDROID_VERSIONS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-sky-700 dark:text-cyan-400">
                  {selectedMfg.verificationStatus === 'verified_official'
                    ? 'Verified official guide'
                    : 'General manufacturer portal'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedMfg.supportedVersions}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Verified {VERIFIED_DATE}</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                {selectedMfg.name}{' '}
                {prefs.selectedModelFamily ? `— ${prefs.selectedModelFamily}` : ''} (
                {prefs.selectedAndroidVersion})
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
                {selectedMfg.caveat}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openGuide(`mfg-${selectedMfg.id}`)}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Open Step-by-Step Portal Guide
                </button>
                <a
                  href={selectedMfg.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Official Website
                </a>
              </div>
            </section>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MANUFACTURERS.map((m) => {
                const selected = m.id === prefs.selectedManufacturerId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, selectedManufacturerId: m.id }))}
                    className={`text-left rounded-2xl border p-4 space-y-1.5 transition-colors ${
                      selected
                        ? 'border-sky-500 dark:border-cyan-400 bg-sky-50/70 dark:bg-[#112744]'
                        : 'border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] hover:border-slate-400 dark:hover:border-[#2c4a73]'
                    }`}
                  >
                    <p className="font-display font-semibold text-base text-slate-900 dark:text-white">
                      {m.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {m.modelFamilies}
                    </p>
                    <p className="text-xs text-sky-700 dark:text-cyan-400 pt-1">
                      {m.verificationStatus === 'verified_official'
                        ? 'Verified official'
                        : 'General portal'}{' '}
                      · {m.supportedVersions}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {screen === 'cable' && <CableGuideView onOpenGuide={openGuide} />}

        {(screen === 'search' || screen === 'offline') && (
          <div className="space-y-6">
            <header className="space-y-2">
              <p className="text-xs sm:text-sm font-medium text-sky-700 dark:text-cyan-400">
                {screen === 'offline' ? 'Available Offline' : 'Searchable Help Center'}
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
                {screen === 'offline' ? 'Offline guide library' : 'Search recovery guides'}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                Filter by manufacturer, model family, Android version, or recovery issue.
              </p>
            </header>

            <div className="space-y-3">
              <div className="relative max-w-2xl">
                <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Samsung, Tecno, Android 14, PIN, FRP..."
                  className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-white dark:bg-[#0d1b30] border border-slate-300 dark:border-[#233b5e] text-sm text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setManufacturerFilter('all')}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    manufacturerFilter === 'all'
                      ? 'bg-sky-600 dark:bg-cyan-400 text-white dark:text-[#071120]'
                      : 'bg-slate-200/70 dark:bg-[#11223b] text-slate-700 dark:text-slate-300 hover:bg-slate-300/70 dark:hover:bg-[#1a3152]'
                  }`}
                >
                  All brands
                </button>
                {MANUFACTURERS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setManufacturerFilter(m.id)}
                    className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      manufacturerFilter === m.id
                        ? 'bg-sky-600 dark:bg-cyan-400 text-white dark:text-[#071120]'
                        : 'bg-slate-200/70 dark:bg-[#11223b] text-slate-700 dark:text-slate-300 hover:bg-slate-300/70 dark:hover:bg-[#1a3152]'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            {filteredGuides.length === 0 ? (
              <StateEmpty
                title="No matching guides found"
                description="Try clearing your search term or selecting All brands to see the full offline catalog."
                actionLabel="Reset Filters"
                onAction={() => {
                  setSearchQuery('');
                  setManufacturerFilter('all');
                }}
              />
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {filteredGuides.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => openGuide(g.id)}
                    className="text-left rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] hover:border-sky-400 dark:hover:border-cyan-400/50 p-5 space-y-2 transition-colors"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="text-sky-700 dark:text-cyan-400 font-medium">
                        {g.manufacturerName}
                      </span>{' '}
                      ·{' '}
                      {g.verificationStatus === 'verified_official'
                        ? 'Verified official'
                        : 'General portal'}{' '}
                      · <span className="tabular-nums">{g.lastVerifiedDate}</span>
                    </p>
                    <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                      {g.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {g.summary}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {screen === 'bookmarks' && (
          <div className="space-y-6">
            <header className="space-y-1">
              <h1 className="font-display font-bold text-3xl text-slate-900 dark:text-white">
                Saved guides
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Bookmarks are saved locally in your browser without needing an account.
              </p>
            </header>
            {savedGuides.length === 0 ? (
              <StateEmpty
                title="No saved guides yet"
                description="Open any recovery guide and choose Save Guide to keep it ready here."
                actionLabel="Browse Help Center"
                onAction={() => navigateTo('search')}
              />
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {savedGuides.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => openGuide(g.id)}
                    className="text-left rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] hover:border-sky-400 dark:hover:border-cyan-400/50 p-5 space-y-2 transition-colors"
                  >
                    <p className="text-xs text-sky-700 dark:text-cyan-400 font-medium">
                      {g.categoryLabel} · {g.manufacturerName}
                    </p>
                    <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                      {g.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{g.summary}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {screen === 'guide' && (
          <GuideViewer
            guide={activeGuide}
            isBookmarked={bookmarks.includes(activeGuide.id)}
            completedSteps={progressMap[activeGuide.id] ?? []}
            onBack={() => navigateTo(previousScreen === 'guide' ? 'home' : previousScreen)}
            onToggleBookmark={toggleBookmark}
            onToggleStep={toggleStep}
          />
        )}

        {screen === 'research' && <ResearchLabView />}

        {screen === 'source' && <SourceExplorerView />}

        {screen === 'settings' && (
          <div className="max-w-3xl space-y-6">
            <header className="space-y-1">
              <h1 className="font-display font-bold text-3xl text-slate-900 dark:text-white">
                Settings & accessibility
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                All preferences stay on your device. No accounts or analytics are used.
              </p>
            </header>

            <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-5">
              <div className="space-y-2.5">
                <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                  Theme
                </h2>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['dark', 'Deep Navy'],
                      ['light', 'Light'],
                      ['system', 'System'],
                    ] as Array<[ThemeMode, string]>
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPrefs((p) => ({ ...p, themeMode: mode }))}
                      className={`min-h-[42px] px-4 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                        prefs.themeMode === mode
                          ? 'bg-sky-600 dark:bg-cyan-400 text-white dark:text-[#071120]'
                          : 'bg-slate-100 dark:bg-[#11223b] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#193052]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-[#1e3556] pt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    Larger text scaling
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Increases base reading size for easier scanning
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.largeText}
                  onClick={() => setPrefs((p) => ({ ...p, largeText: !p.largeText }))}
                  className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold transition-colors ${
                    prefs.largeText
                      ? 'bg-sky-600 dark:bg-cyan-400 text-white dark:text-[#071120]'
                      : 'bg-slate-200 dark:bg-[#162b4a] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {prefs.largeText ? 'On' : 'Off'}
                </button>
              </div>

              <div className="border-t border-slate-200 dark:border-[#1e3556] pt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    Reduced motion
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Disables smooth scrolling and transition animations
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.reducedMotion}
                  onClick={() => setPrefs((p) => ({ ...p, reducedMotion: !p.reducedMotion }))}
                  className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold transition-colors ${
                    prefs.reducedMotion
                      ? 'bg-sky-600 dark:bg-cyan-400 text-white dark:text-[#071120]'
                      : 'bg-slate-200 dark:bg-[#162b4a] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {prefs.reducedMotion ? 'On' : 'Off'}
                </button>
              </div>

              <div className="border-t border-slate-200 dark:border-[#1e3556] pt-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    Language preference (architecture ready)
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    English guide copy is shipped in v1.0; locale hooks are ready for translation packs
                  </p>
                </div>
                <select
                  value={prefs.language}
                  onChange={(e) =>
                    setPrefs((p) => ({
                      ...p,
                      language: e.target.value as UserPreferences['language'],
                    }))
                  }
                  aria-label="Language preference"
                  className="min-h-[42px] px-3 rounded-xl bg-slate-100 dark:bg-[#11223b] border border-slate-300 dark:border-[#233b5e] text-sm text-slate-900 dark:text-white"
                >
                  <option value="en">English</option>
                  <option value="am">Amharic (planned)</option>
                  <option value="es">Spanish (planned)</option>
                  <option value="fr">French (planned)</option>
                </select>
              </div>
            </section>

            <section className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className="min-h-[46px] px-5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                About, Disclaimer & Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => {
                  setBookmarks([]);
                  setProgressMap({});
                  setPrefs({ ...DEFAULT_PREFS, hasCompletedOnboarding: true });
                }}
                className="min-h-[46px] px-5 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
              >
                Clear Local Data
              </button>
            </section>
          </div>
        )}

        {screen === 'about' && (
          <div className="max-w-3xl space-y-6">
            <header className="space-y-1">
              <h1 className="font-display font-bold text-3xl text-slate-900 dark:text-white">
                About DroidRescue v1.0
              </h1>
              <p className="text-sm text-sky-700 dark:text-cyan-400 font-medium">
                Recover Access. Restore Control.
              </p>
            </header>

            <SafetyBanner
              title="Educational Purpose & Disclaimer"
              body="DroidRescue is strictly a legitimate recovery guidance and education application. It cannot reveal, crack, or remove forgotten screen locks, decrypt encrypted data, or bypass Factory Reset Protection (FRP). Recovery outcomes and data preservation are never guaranteed."
              tone="warning"
            />

            <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-sky-600 dark:text-cyan-400" />
                Privacy Policy
              </h2>
              <p>
                DroidRescue never collects PINs, patterns, passwords, Google Account credentials, OTP codes, or personal files. Bookmarks, step completion checkboxes, and display preferences are stored locally on your device only.
              </p>
              <p>
                External recovery resources open only after HTTPS domain allowlist validation against official Google and Android manufacturer support domains:
              </p>
              <ul className="space-y-1.5 list-disc pl-5">
                <li>
                  <a
                    href={OFFICIAL_URLS.googleAccountRecovery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-700 dark:text-cyan-400 hover:underline"
                  >
                    accounts.google.com/signin/recovery
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_URLS.androidUnlockHelp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-700 dark:text-cyan-400 hover:underline"
                  >
                    support.google.com/android/answer/7663172
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_URLS.androidFactoryReset}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-700 dark:text-cyan-400 hover:underline"
                  >
                    support.google.com/android/answer/6088915
                  </a>
                </li>
              </ul>
            </section>
          </div>
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 dark:border-[#1a2f4d] py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>DroidRescue v1.0 · Recover Access. Restore Control.</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigateTo('offline')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Offline Library
            </button>
            <button
              type="button"
              onClick={() => navigateTo('bookmarks')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Saved Guides
            </button>
            <button
              type="button"
              onClick={() => navigateTo('settings')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Settings
            </button>
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Privacy & Disclaimer
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white/95 dark:bg-[#071120]/95 backdrop-blur-md border-t border-slate-200 dark:border-[#1a2f4d] grid grid-cols-5"
        aria-label="Mobile navigation"
      >
        {(
          [
            ['home', 'Home', Home],
            ['research', 'Lab', FlaskConical],
            ['devices', 'Devices', Smartphone],
            ['search', 'Search', Search],
            ['settings', 'Settings', Settings],
          ] as Array<[ActiveScreen, string, React.ComponentType<{ className?: string }>]>
        ).map(([id, label, Icon]) => {
          const active = screen === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigateTo(id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors ${
                active
                  ? 'text-sky-600 dark:text-cyan-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
