import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Cpu,
  Download,
  ExternalLink,
  FlaskConical,
  Laptop,
  Lock,
  Shield,
  Smartphone,
} from 'lucide-react';
import {
  EXECUTIVE_SUMMARY,
  FEASIBILITY_MATRIX,
  FIRST_TASK_TODAY,
  IP_AND_BUSINESS_NOTES,
  LAB_EQUIPMENT,
  LAB_EXPERIMENTS,
  OFFICIAL_CITATIONS,
  RESEARCH_DIRECTIONS,
  RESEARCH_QUESTIONS,
  ROADMAP_PHASES,
  TECH_COMPARISONS,
  THREAT_MODEL,
  type FeasibilityClass,
} from '../data/researchData';
import { ProtocolWorkbench } from './ProtocolWorkbench';
import { SafetyBanner } from './SafetyComponents';

type LabTab =
  | 'overview'
  | 'protocol'
  | 'architecture'
  | 'questions'
  | 'experiments'
  | 'roadmap';

const LAB_NOTES_KEY = 'droidrescue_lab_notes_v1';

export function ResearchLabView() {
  const [tab, setTab] = useState<LabTab>('overview');
  const [feasFilter, setFeasFilter] = useState<FeasibilityClass | 'All'>('All');
  const [openQ, setOpenQ] = useState<number>(1);
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    try {
      const raw = window.localStorage.getItem(LAB_NOTES_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LAB_NOTES_KEY, JSON.stringify(notes));
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  const tabs: Array<{ id: LabTab; label: string }> = [
    { id: 'overview', label: 'Brief & Feasibility' },
    { id: 'protocol', label: 'Protocol Lab' },
    { id: 'architecture', label: 'Architecture & Threats' },
    { id: 'questions', label: 'Questions (12)' },
    { id: 'experiments', label: 'Lab & BOM' },
    { id: 'roadmap', label: 'Roadmap & IP' },
  ];

  const feasibilityOptions: Array<FeasibilityClass | 'All'> = [
    'All',
    'Existing Android APIs',
    'Additional Hardware',
    'Manufacturer Cooperation',
    'Android OS Modification',
    'New Hardware Support',
    'Theoretical / Unproven',
    'Impossible Under Constraints',
  ];

  const filteredFeasibility =
    feasFilter === 'All'
      ? FEASIBILITY_MATRIX
      : FEASIBILITY_MATRIX.filter((f) => f.classification === feasFilter);

  return (
    <div className="space-y-6">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-sky-700 dark:text-cyan-400">
            DroidRescue Secure Recovery Protocol (DSRP) · Proposed Research Initiative
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white text-balance">
            Research & Invention Workbench
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Scientifically separates established Android security, proposed DSRP research directions, unproven hypotheses, and hard security boundaries.
          </p>
        </div>

        <a
          href="/downloads/DroidRescue-v1.0-android-source.zip"
          download="DroidRescue-v1.0-android-source.zip"
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" />
          Download Full Bundle ZIP
        </a>
      </header>

      {/* Segmented Tab Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-[#1e3556]">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[42px] px-4 rounded-t-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              tab === t.id
                ? 'border-sky-600 dark:border-cyan-400 text-sky-700 dark:text-cyan-400 bg-sky-50/60 dark:bg-[#0d1f36]'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW, COMPETITIVE ANALYSIS, FEASIBILITY */}
      {tab === 'overview' && (
        <div className="space-y-8">
          <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-4">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              Executive Summary & Scientific Honesty
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {EXECUTIVE_SUMMARY.problem}
            </p>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {EXECUTIVE_SUMMARY.gap}
            </p>
            <div className="grid md:grid-cols-3 gap-4 pt-2">
              {EXECUTIVE_SUMMARY.scientificStance.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl bg-slate-100/80 dark:bg-[#11223b] p-4 space-y-1.5"
                >
                  <p className="font-display font-semibold text-sm text-sky-700 dark:text-cyan-400">
                    {s.label}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <SafetyBanner
            title={FIRST_TASK_TODAY.title}
            body={FIRST_TASK_TODAY.summary}
          />

          <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-[#1e3556]">
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                Existing Android Security & Recovery Comparison
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[780px]">
                <thead className="bg-slate-100 dark:bg-[#11223b] text-xs text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="p-3.5 font-semibold">Technology</th>
                    <th className="p-3.5 font-semibold">Can Do</th>
                    <th className="p-3.5 font-semibold">Cannot Do</th>
                    <th className="p-3.5 font-semibold">How DSRP Differs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#1e3556]">
                  {TECH_COMPARISONS.map((row) => (
                    <tr key={row.name} className="align-top">
                      <td className="p-3.5 font-display font-semibold text-slate-900 dark:text-white">
                        {row.name}
                      </td>
                      <td className="p-3.5 text-slate-600 dark:text-slate-300">{row.canDo}</td>
                      <td className="p-3.5 text-slate-600 dark:text-slate-300">{row.cannotDo}</td>
                      <td className="p-3.5 text-sky-800 dark:text-cyan-300/90">
                        {row.dsrpDifference}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                Technical Feasibility Matrix
              </h2>
              <select
                value={feasFilter}
                onChange={(e) => setFeasFilter(e.target.value as FeasibilityClass | 'All')}
                aria-label="Filter feasibility class"
                className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-[#0d1b30] border border-slate-300 dark:border-[#233b5e] text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                {feasibilityOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFeasibility.map((f) => (
                <div
                  key={f.feature}
                  className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-5 space-y-2"
                >
                  <p className="text-xs font-medium text-sky-700 dark:text-cyan-400">
                    {f.classification} · {f.complexity} · {f.estimatedCost}
                  </p>
                  <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                    {f.feature}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {f.notes}
                  </p>
                  <p className="text-xs text-amber-700 dark:text-amber-300/90 pt-1">
                    Key risk: {f.primaryRisk}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: INTERACTIVE PROTOCOL LAB */}
      {tab === 'protocol' && <ProtocolWorkbench />}

      {/* TAB 3: ARCHITECTURE, 5 RESEARCH DIRECTIONS & THREAT MODEL */}
      {tab === 'architecture' && (
        <div className="space-y-8">
          <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-5">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              Conceptual 3-Product DSRP Architecture
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Conceptual research diagram — existing consumer Android devices do not expose a universal pre-unlock recovery interface without OEM integration.
            </p>
            <div className="grid md:grid-cols-4 gap-3">
              {[
                { icon: Smartphone, title: '1. Android App (v0.2)', sub: 'Kotlin, Compose, Keystore, Room — authorized device UI' },
                { icon: Cpu, title: '2. USB-C Token (v0.4)', sub: 'ESP32-S3 + optional ATECC608B SE — ECDSA signing & button presence' },
                { icon: Laptop, title: '3. Desktop Relay (v0.3)', sub: 'Windows .NET 8 — blind E2EE relay, replay & epoch verifier' },
                { icon: Shield, title: '4. OEM Service (Future)', sub: 'Signed recovery attestation, revocation & cooldown checks' },
              ].map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.title}
                    className="rounded-xl bg-slate-100 dark:bg-[#11223b] border border-slate-200 dark:border-[#233b5e] p-4 space-y-2"
                  >
                    <Icon className="h-5 w-5 text-sky-600 dark:text-cyan-400" />
                    <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                      {node.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {node.sub}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              Five Original Research Directions
            </h2>
            <div className="space-y-4">
              {RESEARCH_DIRECTIONS.map((dir) => (
                <div
                  key={dir.id}
                  className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      {dir.title}
                    </h3>
                    <span className="text-xs font-medium text-sky-700 dark:text-cyan-400">
                      {dir.feasibility}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {dir.howItWorks}
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs pt-1">
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Genuinely new:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">{dir.genuinelyNew}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Failure modes:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">{dir.failureModes}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        OEM cooperation:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">{dir.oemCooperation}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-[#1e3556]">
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
                <Lock className="h-5 w-5 text-sky-600 dark:text-cyan-400" />
                Security Threat Model (12 Attack Vectors)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm min-w-[820px]">
                <thead className="bg-slate-100 dark:bg-[#11223b] text-xs text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="p-3.5 font-semibold">Attack</th>
                    <th className="p-3.5 font-semibold">Objective</th>
                    <th className="p-3.5 font-semibold">DSRP Defense</th>
                    <th className="p-3.5 font-semibold">Residual Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#1e3556]">
                  {THREAT_MODEL.map((t) => (
                    <tr key={t.attack} className="align-top">
                      <td className="p-3.5 font-display font-semibold text-slate-900 dark:text-white">
                        {t.attack}
                      </td>
                      <td className="p-3.5 text-slate-600 dark:text-slate-300">{t.objective}</td>
                      <td className="p-3.5 text-slate-700 dark:text-slate-200">{t.defense}</td>
                      <td className="p-3.5 text-amber-700 dark:text-amber-300/90">
                        {t.residualRisk}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: 12 ORIGINAL RESEARCH QUESTIONS */}
      {tab === 'questions' && (
        <div className="space-y-3">
          {RESEARCH_QUESTIONS.map((rq) => {
            const expanded = openQ === rq.id;
            return (
              <div
                key={rq.id}
                className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenQ(expanded ? -1 : rq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-[#11223b]/60 transition-colors"
                >
                  <span className="font-display font-semibold text-base text-slate-900 dark:text-white">
                    Q{rq.id}. {rq.question}
                  </span>
                  {expanded ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-sky-600 dark:text-cyan-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />
                  )}
                </button>
                {expanded && (
                  <div className="px-5 pb-5 grid md:grid-cols-2 gap-4 text-xs sm:text-sm border-t border-slate-200 dark:border-[#1e3556] pt-4">
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Research Gap:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">{rq.gap}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Hypothesis:{' '}
                      </span>
                      <span className="text-sky-800 dark:text-cyan-300">{rq.hypothesis}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Methodology & Setup:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {rq.methodology} ({rq.setup})
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Success Criteria:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {rq.successCriteria}
                      </span>
                    </div>
                    <div className="md:col-span-2 text-xs text-amber-700 dark:text-amber-300/90">
                      Limitations: {rq.limitations} · Existing solutions: {rq.existingSolutions}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 5: LOW-COST LAB EQUIPMENT & EXPERIMENTS 1–5 */}
      {tab === 'experiments' && (
        <div className="space-y-8">
          <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-4">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              First Practical Task Today
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {FIRST_TASK_TODAY.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] overflow-hidden">
            <div className="p-5 border-b border-slate-200 dark:border-[#1e3556]">
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                Low-Cost Laboratory Equipment (Staged Budget)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[680px]">
                <thead className="bg-slate-100 dark:bg-[#11223b] text-xs text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="p-3.5 font-semibold">Component</th>
                    <th className="p-3.5 font-semibold">Stage</th>
                    <th className="p-3.5 font-semibold">Est. Cost</th>
                    <th className="p-3.5 font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#1e3556]">
                  {LAB_EQUIPMENT.map((eq) => (
                    <tr key={eq.item}>
                      <td className="p-3.5 font-medium text-slate-900 dark:text-white">
                        {eq.item}
                      </td>
                      <td className="p-3.5 font-mono text-xs text-sky-700 dark:text-cyan-400">
                        {eq.stage}
                      </td>
                      <td className="p-3.5 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-200">
                        {eq.estimatedUsd}
                      </td>
                      <td className="p-3.5 text-slate-600 dark:text-slate-300 text-xs">
                        {eq.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-sky-600 dark:text-cyan-400" />
              First Five Controlled Experiments (Lab Notebook)
            </h2>
            {LAB_EXPERIMENTS.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-mono text-sky-700 dark:text-cyan-400">
                    Experiment {exp.number} · Status:{' '}
                    {notes[exp.id]?.trim() ? 'Notes Recorded' : 'NOT YET EXECUTED'}
                  </p>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{exp.objective}</p>
                </div>

                <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                  {exp.procedure.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Success criteria: {exp.criteria} · Safety: {exp.safety}
                </p>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Actual Result Log (saved locally in browser)
                  </span>
                  <textarea
                    rows={2}
                    value={notes[exp.id] ?? ''}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, [exp.id]: e.target.value }))
                    }
                    placeholder="Record real observed measurements, hardware model, date, or errors here..."
                    className="w-full rounded-xl bg-slate-100 dark:bg-[#091527] border border-slate-300 dark:border-[#233b5e] p-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400"
                  />
                </label>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* TAB 6: 12-MONTH ROADMAP, IP, COMMERCIALIZATION & CITATIONS */}
      {tab === 'roadmap' && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              12-Month Development Roadmap
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ROADMAP_PHASES.map((phase) => (
                <div
                  key={phase.version}
                  className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-5 space-y-3"
                >
                  <p className="text-xs font-mono text-sky-700 dark:text-cyan-400">
                    {phase.version} · {phase.months}
                  </p>
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {phase.title}
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {phase.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-[#1e3556]">
                    Gate: {phase.gateCriteria}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid lg:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                IP Protection (EIPA & International PCT)
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {IP_AND_BUSINESS_NOTES.ipStrategy.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Commercialization Strategy
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-[#1e3556]">
                {IP_AND_BUSINESS_NOTES.commercialization.map((c) => (
                  <div key={c.partner} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                      {c.partner}
                    </p>
                    <p className="text-xs text-sky-700 dark:text-cyan-400">{c.model}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{c.value}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-4">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              Official Android Documentation & Research References
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {OFFICIAL_CITATIONS.map((cite) => (
                <a
                  key={cite.url}
                  href={cite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-200 dark:border-[#1e3556] hover:border-sky-400 dark:hover:border-cyan-400/50 p-4 flex items-start justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                      {cite.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {cite.publisher} · {cite.type} · {cite.year}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-sky-600 dark:text-cyan-400 mt-0.5" />
                </a>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
