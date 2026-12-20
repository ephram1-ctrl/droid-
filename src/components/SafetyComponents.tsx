import React, { useState } from 'react';
import {
  AlertTriangle,
  Info,
  Shield,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { ASSETS } from '../data/recoveryCatalog';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function MediaFrame({ src, alt, fallbackTitle, className = '' }: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0d1b30] to-[#132948] text-cyan-300 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Smartphone className="h-10 w-10 opacity-80" />
        <span className="text-sm font-medium text-slate-300">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface SafetyBannerProps {
  title: string;
  body: string;
  tone?: 'info' | 'warning';
}

export function SafetyBanner({ title, body, tone = 'info' }: SafetyBannerProps) {
  const isWarning = tone === 'warning';
  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 flex items-start gap-3.5 ${
        isWarning
          ? 'bg-amber-50 dark:bg-[#2a1f0a] border-amber-300/70 dark:border-amber-500/35 text-amber-950 dark:text-amber-100'
          : 'bg-sky-50 dark:bg-[#0d2238] border-sky-200 dark:border-cyan-500/25 text-slate-900 dark:text-slate-100'
      }`}
      role={isWarning ? 'alert' : 'note'}
    >
      {isWarning ? (
        <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
      ) : (
        <Shield className="h-5 w-5 shrink-0 mt-0.5 text-sky-600 dark:text-cyan-400" />
      )}
      <div className="space-y-1 min-w-0">
        <p className="font-display font-semibold text-sm sm:text-base">{title}</p>
        <p
          className={`text-sm leading-relaxed ${
            isWarning
              ? 'text-amber-900/90 dark:text-amber-100/85'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          {body}
        </p>
      </div>
    </div>
  );
}

interface StateEmptyProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function StateEmpty({ title, description, actionLabel, onAction }: StateEmptyProps) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] px-6 py-12 text-center flex flex-col items-center gap-3">
      <div className="h-12 w-12 rounded-2xl bg-slate-100 dark:bg-[#132642] flex items-center justify-center text-sky-600 dark:text-cyan-400">
        <Info className="h-6 w-6" />
      </div>
      <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-slate-100">
        {title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] text-sm font-semibold transition-colors whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

interface FactoryResetModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function FactoryResetModal({ open, onCancel, onConfirm }: FactoryResetModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-warning-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-amber-400/40 bg-white dark:bg-[#0d1b30] p-6 shadow-2xl space-y-5">
        <div className="flex items-start gap-3">
          <div className="h-11 w-11 shrink-0 rounded-xl bg-amber-100 dark:bg-amber-500/15 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2
              id="reset-warning-title"
              className="font-display font-bold text-xl text-slate-900 dark:text-slate-100"
            >
              Read Before Factory Reset Guidance
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Important data loss and Factory Reset Protection notice
            </p>
          </div>
        </div>

        <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
          <li>
            A factory reset can permanently erase local photos, messages, files, and app data that were not backed up.
          </li>
          <li>
            Factory Reset Protection (FRP) still requires the Google Account previously associated with the device.
          </li>
          <li>
            DroidRescue cannot decrypt encrypted user data, bypass FRP, or guarantee data recovery.
          </li>
        </ul>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            I Understand, View Guide
          </button>
        </div>
      </div>
    </div>
  );
}

interface OnboardingBannerProps {
  onDismiss: () => void;
}

export function OnboardingView({ onDismiss }: OnboardingBannerProps) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#071120] text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 sm:p-10 space-y-8 cyan-edge-glow">
        <div className="flex items-center gap-4">
          <MediaFrame
            src={ASSETS.logo}
            alt="DroidRescue shield and smartphone emblem"
            fallbackTitle="DroidRescue"
            className="h-16 w-16 rounded-2xl object-cover shrink-0 border border-cyan-500/30"
          />
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              DroidRescue
            </h1>
            <p className="text-sm sm:text-base text-sky-600 dark:text-cyan-400 font-medium">
              Recover Access. Restore Control.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-display font-semibold text-xl text-balance">
            Safe, legitimate recovery guidance for Android owners
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            DroidRescue helps you understand forgotten PIN, pattern, and password recovery options, Google Account verification, official manufacturer portals, and what USB-C phone-to-phone cables can genuinely do.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 pt-1">
          <div className="rounded-2xl bg-slate-100/80 dark:bg-[#11223b] p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-display font-semibold text-sm text-slate-900 dark:text-slate-100">
              <ShieldCheck className="h-4 w-4 text-sky-600 dark:text-cyan-400" />
              What it does
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Provides offline step-by-step guides, device compatibility portals, reset warnings, and the complete native Kotlin Android Studio source code.
            </p>
          </div>
          <div className="rounded-2xl bg-amber-50 dark:bg-[#2a1f0a] p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-display font-semibold text-sm text-amber-900 dark:text-amber-200">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              What it never does
            </div>
            <p className="text-sm text-amber-900/85 dark:text-amber-100/85 leading-relaxed">
              Never bypasses lock screens or FRP, never cracks PINs or reads encrypted files over cable, and never asks for passwords or OTP codes.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-200 dark:border-[#1e3556]">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Version 1.0 · Offline-first · Zero credentials collected
          </p>
          <button
            type="button"
            onClick={onDismiss}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] font-semibold text-sm transition-colors whitespace-nowrap"
          >
            Continue to DroidRescue
          </button>
        </div>
      </div>
    </div>
  );
}
