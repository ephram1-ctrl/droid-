import React from 'react';
import {
  Cable,
  CheckCircle2,
  ExternalLink,
  XCircle,
} from 'lucide-react';
import {
  ASSETS,
  CABLE_CAPABILITIES,
  OFFICIAL_URLS,
} from '../data/recoveryCatalog';
import { MediaFrame, SafetyBanner } from './SafetyComponents';

interface CableGuideViewProps {
  onOpenGuide: (guideId: string) => void;
}

export function CableGuideView({ onOpenGuide }: CableGuideViewProps) {
  const unsupported = CABLE_CAPABILITIES.filter((c) => !c.supported);
  const supported = CABLE_CAPABILITIES.filter((c) => c.supported);

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <p className="text-xs sm:text-sm font-medium text-sky-700 dark:text-cyan-400">
            Phone-to-Phone USB-C Reality Check
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white text-balance">
            What a phone-to-phone cable can and cannot do
          </h1>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Modern Android uses hardware-backed encryption and Verified Boot. No legitimate app — over a USB-C cable, OTG adapter, Bluetooth, or ADB — can unlock another phone or remove a forgotten screen lock. Here is what actually works safely.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenGuide('core-cable')}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <Cable className="h-4 w-4" />
              Open Step Checklist
            </button>
            <a
              href={OFFICIAL_URLS.googleFindMyDevice}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4" />
              Google Find My Device
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-[#1e3556] bg-[#0b1629] min-h-[240px]">
          <MediaFrame
            src={ASSETS.cable}
            alt="Two Android smartphones connected via a USB-C cable for safe emergency charging and post-reset transfer"
            fallbackTitle="Safe USB-C Companion Guide"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <SafetyBanner
        title="Why no real app can unlock a phone by cable"
        body="Beware of apps or websites claiming a 'USB-C cable unlock' or 'FRP bypass'. Android stores encryption keys in a hardware keystore that never releases data over USB while locked."
        tone="warning"
      />

      <div className="grid md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-5">
          <h2 className="font-display font-semibold text-xl text-slate-900 dark:text-white flex items-center gap-2.5">
            <XCircle className="h-5 w-5 text-rose-500 dark:text-rose-400" />
            Not Possible Over Cable
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-[#1e3556]">
            {unsupported.map((item) => (
              <div key={item.title} className="py-4 first:pt-0 last:pb-0 space-y-1">
                <p className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">
                  {item.title}
                </p>
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {item.summary}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-5">
          <h2 className="font-display font-semibold text-xl text-slate-900 dark:text-white flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            Legitimate Cable & Companion Uses
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-[#1e3556]">
            {supported.map((item) => (
              <div key={item.title} className="py-4 first:pt-0 last:pb-0 space-y-1">
                <p className="font-display font-semibold text-base text-slate-900 dark:text-slate-100">
                  {item.title}
                </p>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {item.summary}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
