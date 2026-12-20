import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckSquare,
  Copy,
  ExternalLink,
  Share2,
  Square,
} from 'lucide-react';
import type { RecoveryGuide } from '../types/recovery';
import { getDisplayHost, isSafeOfficialUrl } from '../utils/urlValidator';
import { SafetyBanner } from './SafetyComponents';

interface GuideViewerProps {
  guide: RecoveryGuide;
  isBookmarked: boolean;
  completedSteps: number[];
  onBack: () => void;
  onToggleBookmark: (guideId: string) => void;
  onToggleStep: (guideId: string, stepOrder: number) => void;
}

export function GuideViewer({
  guide,
  isBookmarked,
  completedSteps,
  onBack,
  onToggleBookmark,
  onToggleStep,
}: GuideViewerProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const urlValid = isSafeOfficialUrl(guide.officialUrl);
  const progressPct = guide.steps.length
    ? Math.round((completedSteps.length / guide.steps.length) * 100)
    : 0;

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 2600);
  };

  const handleCopyLink = async () => {
    if (!urlValid) {
      flashNotice('Link failed HTTPS verification.');
      return;
    }
    try {
      await navigator.clipboard.writeText(guide.officialUrl);
      flashNotice('Official link copied to clipboard.');
    } catch {
      flashNotice('Could not copy automatically. Please copy from the link below.');
    }
  };

  const handleShare = async () => {
    const text = `${guide.title}\n\n${guide.summary}\n\nOfficial resource: ${guide.officialUrl}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: guide.title, text, url: guide.officialUrl });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      flashNotice('Guide summary and link copied for sharing.');
    } catch {
      flashNotice('Sharing is not supported in this browser.');
    }
  };

  return (
    <article className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] px-3 -ml-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(guide.id)}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border text-sm font-medium transition-colors whitespace-nowrap ${
              isBookmarked
                ? 'border-sky-600/40 dark:border-cyan-400/50 bg-sky-50 dark:bg-cyan-400/15 text-sky-700 dark:text-cyan-300'
                : 'border-slate-300 dark:border-[#233b5e] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642]'
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            {isBookmarked ? 'Saved' : 'Save Guide'}
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
            aria-label="Share guide"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>
        </div>
      </div>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <span className="text-sky-700 dark:text-cyan-400 font-medium">
            {guide.manufacturerName}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {guide.verificationStatus === 'verified_official'
              ? 'Verified official resource'
              : 'General manufacturer portal'}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Verified {guide.lastVerifiedDate}</span>
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-slate-900 dark:text-white text-balance">
          {guide.title}
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
          {guide.summary}
        </p>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Applies to: {guide.modelFamily} · {guide.supportedAndroidVersions} · Available offline
        </p>
      </header>

      <SafetyBanner
        title={
          guide.requiresResetWarning
            ? 'Data Loss & Factory Reset Protection Notice'
            : 'Important Recovery Caveat'
        }
        body={guide.caveat}
        tone={guide.requiresResetWarning ? 'warning' : 'info'}
      />

      <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100">
            Step-by-step guidance
          </h2>
          <span className="text-sm font-mono tabular-nums text-sky-700 dark:text-cyan-400">
            {completedSteps.length}/{guide.steps.length} done ({progressPct}%)
          </span>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-[#162b4a] overflow-hidden">
          <div
            className="h-full bg-sky-600 dark:bg-cyan-400 transition-transform duration-200 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        <div className="divide-y divide-slate-200 dark:divide-[#1e3556]">
          {guide.steps.map((step) => {
            const done = completedSteps.includes(step.order);
            return (
              <button
                key={step.order}
                type="button"
                onClick={() => onToggleStep(guide.id, step.order)}
                className="w-full py-4 text-left flex items-start gap-3.5 hover:bg-slate-50/70 dark:hover:bg-[#11223b]/60 -mx-2 px-2 rounded-xl transition-colors"
              >
                <span className="mt-0.5 shrink-0 text-sky-600 dark:text-cyan-400">
                  {done ? <CheckSquare className="h-5 w-5" /> : <Square className="h-5 w-5 opacity-70" />}
                </span>
                <div className="space-y-1 min-w-0">
                  <p
                    className={`font-display font-semibold text-base ${
                      done
                        ? 'text-slate-500 dark:text-slate-400 line-through'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {step.order}. {step.title}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.instruction}
                  </p>
                  {step.safetyNote && (
                    <p className="text-xs sm:text-sm text-sky-700 dark:text-cyan-300/90 pt-0.5">
                      Note: {step.safetyNote}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100">
            Validated official resource
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Host: <span className="font-mono text-slate-800 dark:text-slate-200">{getDisplayHost(guide.officialUrl)}</span> · HTTPS verified
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {urlValid ? (
            <a
              href={guide.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4" />
              Open {guide.officialLinkLabel}
            </a>
          ) : (
            <span className="text-sm text-rose-600 dark:text-rose-400">
              External URL failed safety validation and cannot be opened.
            </span>
          )}
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
          >
            <Copy className="h-4 w-4" />
            Copy Official Link
          </button>
        </div>

        {notice && (
          <p className="text-sm font-medium text-sky-700 dark:text-cyan-400" role="status">
            {notice}
          </p>
        )}
      </section>
    </article>
  );
}
