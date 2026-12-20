import React, { useState } from 'react';
import {
  Copy,
  Download,
  FileCode2,
  FolderOpen,
  Terminal,
} from 'lucide-react';
import manifest from '../data/androidProjectManifest.json';
import { SafetyBanner } from './SafetyComponents';

interface ProjectFile {
  path: string;
  size: number;
  content: string;
}

const files = manifest.files as ProjectFile[];

export function SourceExplorerView() {
  const [selectedPath, setSelectedPath] = useState<string>(
    files.find((f) => f.path.endsWith('MainActivity.kt'))?.path ?? files[0]?.path ?? ''
  );
  const [filterText, setFilterText] = useState('');
  const [copied, setCopied] = useState(false);

  const visibleFiles = files.filter((f) =>
    f.path.toLowerCase().includes(filterText.trim().toLowerCase())
  );
  const activeFile = files.find((f) => f.path === selectedPath) ?? visibleFiles[0];
  const zipKb = (manifest.zipBytes / 1024).toFixed(1);

  const handleCopy = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-sky-700 dark:text-cyan-400">
            Native Kotlin · Jetpack Compose · Material 3 · Gradle Kotlin DSL
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            Android Studio Source Project
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Inspect all {manifest.fileCount} source files or download the complete project archive to open directly in Android Studio on Windows, macOS, or Linux.
          </p>
        </div>

        <a
          href={manifest.zipUrl}
          download="DroidRescue-v1.0-android-source.zip"
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" />
          Download ZIP ({zipKb} KB)
        </a>
      </div>

      <SafetyBanner
        title="APK Build Environment Note"
        body="This web preview environment runs Node.js and Python without Java, Gradle, or the Android SDK, so the compiled .apk could not be built here. Every Kotlin, Compose, Room, DataStore, resource, and test file is generated and packaged cleanly in the ZIP above for Android Studio."
      />

      <div className="grid lg:grid-cols-12 gap-4 rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] overflow-hidden">
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-[#1e3556] flex flex-col max-h-[520px]">
          <div className="p-3 border-b border-slate-200 dark:border-[#1e3556] space-y-2">
            <div className="flex items-center gap-2 text-sm font-display font-semibold text-slate-900 dark:text-slate-100">
              <FolderOpen className="h-4 w-4 text-sky-600 dark:text-cyan-400" />
              Project files ({visibleFiles.length})
            </div>
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter files (e.g. .kt, xml, gradle)"
              className="w-full min-h-[40px] px-3 rounded-lg bg-slate-100 dark:bg-[#11223b] border border-slate-200 dark:border-[#233b5e] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400"
            />
          </div>
          <div className="overflow-y-auto flex-1 p-2 space-y-0.5">
            {visibleFiles.map((file) => {
              const active = activeFile?.path === file.path;
              const shortName = file.path.split('/').pop() ?? file.path;
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedPath(file.path)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    active
                      ? 'bg-sky-50 dark:bg-cyan-400/15 text-sky-800 dark:text-cyan-300'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#132642]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    <span className="text-xs font-mono truncate">{shortName}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-500 truncate pl-5">
                    {file.path}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="lg:col-span-8 flex flex-col max-h-[520px] min-w-0">
          {activeFile && (
            <>
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-[#1e3556]">
                <span className="text-xs font-mono text-slate-700 dark:text-slate-300 truncate">
                  {activeFile.path}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-slate-300 dark:border-[#233b5e] text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] whitespace-nowrap shrink-0"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="p-4 overflow-auto flex-1 text-xs leading-relaxed font-mono bg-slate-950 text-slate-200">
                <code>{activeFile.content}</code>
              </pre>
            </>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-6 space-y-4">
        <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white flex items-center gap-2">
          <Terminal className="h-5 w-5 text-sky-600 dark:text-cyan-400" />
          Windows & Phone-Only Build Instructions
        </h2>
        <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="space-y-2">
            <h3 className="font-display font-semibold text-slate-900 dark:text-slate-100">
              Android Studio on Windows
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>Install Android Studio Ladybug (2024.2.1+) with JDK 17 and SDK Platform 35.</li>
              <li>Extract <span className="font-mono text-xs">DroidRescue-v1.0-android-source.zip</span> and choose File → Open.</li>
              <li>Sync Gradle, enable USB debugging on your unlocked test phone, and press Run to install.</li>
              <li>Run <span className="font-mono text-xs">./gradlew assembleDebug</span> for a debug APK or <span className="font-mono text-xs">./gradlew testDebugUnitTest</span> for unit tests.</li>
            </ol>
          </div>
          <div className="space-y-2">
            <h3 className="font-display font-semibold text-slate-900 dark:text-slate-100">
              Phone-Only Workflow
            </h3>
            <p>
              Android Studio does not run natively on Android phones. If you only have a smartphone, upload the extracted project to a private GitHub repository and build the debug APK using a cloud runner such as <strong>GitHub Actions</strong> or <strong>GitHub Codespaces</strong> (JDK 17 + Android command-line tools), then download and install the generated APK.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
