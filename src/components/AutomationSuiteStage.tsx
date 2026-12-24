import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Layers,
  Maximize2,
  Play,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';

export interface AutomationStat {
  value: string;
  label: string;
  sub: string;
  accent: 'pass' | 'neutral' | 'accent';
  tag: string;
}

export interface AopPainCard {
  id: string;
  code: string;
  title: string;
  desc: string;
}

export interface AopActionTool {
  id: string;
  shortcut: string;
  badge: string;
  title: string;
  subtitle: string;
  img: string;
  alt: string;
  caption: string;
  bullets: string[];
}

export interface BlockingError {
  id: string;
  name: string;
  detail: string;
}

export interface WarningItem {
  id: string;
  name: string;
}

export interface PreflightScenario {
  id: string;
  label: string;
  status: string;
  statusType: 'pass' | 'blocked' | 'warn';
  blockedIds: string[];
  warnIds: string[];
  summary: string;
  logs: string[];
}

export interface TimelineStep {
  date: string;
  tag: string;
  title: string;
  desc: string;
}

export interface TakeawayItem {
  num: string;
  title: string;
  desc: string;
}

export interface PipelineNode {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  metric: string;
  painSolved: string;
  outputs: string[];
}

export interface HarnessGate {
  id: string;
  name: string;
  rule: string;
  detail: string;
}

export interface GateScenario {
  id: string;
  label: string;
  command: string;
  summary: string;
  status: string;
  statusType: 'pass' | 'blocked';
  blockedGates: string[];
  logLines: string[];
}

export interface VerifiedBenchmark {
  product: string;
  panels: string;
  engine: string;
  diff: string;
  note: string;
}

export interface AutomationSuiteConfig {
  aopExport: {
    title: string;
    subtitle: string;
    stats: AutomationStat[];
    painCards: AopPainCard[];
    actionTools: AopActionTool[];
    blockingErrors: BlockingError[];
    warningItems: WarningItem[];
    scenarios: PreflightScenario[];
    timeline: TimelineStep[];
    takeaways: TakeawayItem[];
  };
  mockupRunner: {
    title: string;
    subtitle: string;
    repoUrl: string;
    stats: AutomationStat[];
    pipeline: PipelineNode[];
    gates: HarnessGate[];
    scenarios: GateScenario[];
    benchmarks: VerifiedBenchmark[];
  };
}

interface AutomationSuiteStageProps {
  config: AutomationSuiteConfig;
  onZoomImage: (url: string, caption: string) => void;
}

export const AutomationSuiteStage: React.FC<AutomationSuiteStageProps> = ({
  config,
  onZoomImage,
}) => {
  const [activeTab, setActiveTab] = useState<'aop' | 'mockup'>('aop');
  const [aopScenarioId, setAopScenarioId] = useState(config.aopExport.scenarios[0]?.id ?? 'ok');
  const [mockupScenarioId, setMockupScenarioId] = useState(
    config.mockupRunner.scenarios[0]?.id ?? 'happy-path'
  );

  const aopScenario =
    config.aopExport.scenarios.find((s) => s.id === aopScenarioId) ??
    config.aopExport.scenarios[0];
  const mockupScenario =
    config.mockupRunner.scenarios.find((s) => s.id === mockupScenarioId) ??
    config.mockupRunner.scenarios[0];

  const statAccentClass = (accent: AutomationStat['accent']) => {
    if (accent === 'pass') return 'text-emerald-700 dark:text-emerald-300';
    if (accent === 'accent') return 'text-brand-600 dark:text-night-lamp';
    return 'text-ink dark:text-night-text';
  };

  return (
    <div className="space-y-6">
      {/* Sub-project Switcher */}
      <div className="proof-card bg-paper-beige dark:bg-night-card p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-[11px] uppercase tracking-wider font-extrabold text-brand-600 dark:text-night-lamp">
            2 dự án con · Photoshop Automation Pipeline
          </div>
          <p className="text-xs text-paper-text dark:text-night-muted">
            Chuyển đổi giữa công cụ xuất file in <strong>AOP Export (F9)</strong> và công cụ chạy mockup hàng loạt{' '}
            <strong>POD Mockup Runner</strong>.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-full bg-paper dark:bg-night-surface border border-[#4a3728]/20 dark:border-night-border shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('aop')}
            className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'aop'
                ? 'bg-brand-500 text-paper shadow-sm'
                : 'text-paper-text dark:text-night-muted hover:text-ink dark:hover:text-night-text'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>01 · AOP Export</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mockup')}
            className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'mockup'
                ? 'bg-brand-500 text-paper shadow-sm'
                : 'text-paper-text dark:text-night-muted hover:text-ink dark:hover:text-night-text'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>02 · Mockup Runner</span>
          </button>
        </div>
      </div>

      {/* TAB 01: AOP EXPORT & LEARN TEMPLATE */}
      {activeTab === 'aop' && (
        <div className="space-y-8 animate-fade-up">
          {/* Header */}
          <div className="space-y-1.5">
            <span className="inline-block px-2.5 py-0.5 bg-ink text-paper dark:bg-night-lamp dark:text-ink text-[11px] font-extrabold uppercase">
              Sub-project 01 · Artboard · Action (.atn) · ExtendScript (.jsx)
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold">
              {config.aopExport.title}
            </h3>
            <p className="text-sm text-paper-text dark:text-night-muted max-w-3xl">
              {config.aopExport.subtitle}
            </p>
          </div>

          {/* 4 Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {config.aopExport.stats.map((s) => (
              <div
                key={s.tag}
                className="proof-card bg-paper dark:bg-night-card p-4 space-y-1.5 flex flex-col justify-between"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-paper-muted dark:text-night-muted">
                  {s.tag}
                </span>
                <div className={`font-heading text-2xl sm:text-3xl font-extrabold ${statAccentClass(s.accent)}`}>
                  {s.value}
                </div>
                <div className="text-xs font-extrabold">{s.label}</div>
                <p className="text-[11px] leading-relaxed text-paper-text dark:text-night-muted">
                  {s.sub}
                </p>
              </div>
            ))}
          </div>

          {/* 4 Pain Cards */}
          <div className="space-y-3">
            <h4 className="font-heading text-base font-extrabold">4 Nỗi đau thao tác tay được giải quyết</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {config.aopExport.painCards.map((pain) => (
                <div key={pain.id} className="proof-card bg-paper-beige dark:bg-night-card p-4 space-y-1.5">
                  <span className="inline-block px-2 py-0.5 bg-brand-500/15 text-brand-700 dark:text-night-lamp text-[10px] font-extrabold rounded">
                    {pain.code}
                  </span>
                  <div className="text-sm font-extrabold">{pain.title}</div>
                  <p className="text-xs text-paper-text dark:text-night-muted leading-relaxed">
                    {pain.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2 Action Tools with real dialog screenshots */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {config.aopExport.actionTools.map((tool) => (
              <div
                key={tool.id}
                className="proof-card bg-paper dark:bg-night-card p-4 sm:p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp">
                      {tool.badge}
                    </span>
                    <kbd className="px-2 py-0.5 rounded bg-ink text-paper dark:bg-night-lamp dark:text-ink text-[11px] font-mono font-bold">
                      {tool.shortcut}
                    </kbd>
                  </div>
                  <h4 className="font-heading text-lg font-extrabold">{tool.title}</h4>
                  <p className="text-xs text-paper-text dark:text-night-muted">{tool.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onZoomImage(tool.img, tool.caption)}
                  className="group relative block w-full overflow-hidden rounded border border-[#4a3728]/20 dark:border-night-border bg-paper-beige dark:bg-night-surface cursor-pointer"
                >
                  <img
                    src={tool.img}
                    alt={tool.alt}
                    className="w-full h-auto max-h-[260px] object-contain mx-auto group-hover:scale-[1.02] transition-transform"
                  />
                  <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-ink/85 text-paper">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>

                <ul className="space-y-1.5 text-xs text-paper-text dark:text-night-muted">
                  {tool.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Interactive Preflight Simulator */}
          <div className="proof-card bg-paper dark:bg-night-card p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Mô phỏng Preflight (7 lỗi chặn E1–E7 · 6 cảnh báo W1–W6)</span>
                </div>
                <p className="text-xs text-paper-text dark:text-night-muted">
                  Bấm từng kịch bản để xem script chặn lỗi hay cảnh báo như thế nào ngay trong Photoshop.
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold font-mono ${
                  aopScenario.statusType === 'pass'
                    ? 'bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 border border-emerald-600/30'
                    : aopScenario.statusType === 'warn'
                    ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/35'
                    : 'bg-red-600/15 text-red-800 dark:text-red-300 border border-red-600/30'
                }`}
              >
                {aopScenario.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {config.aopExport.scenarios.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setAopScenarioId(sc.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    sc.id === aopScenario.id
                      ? 'bg-ink text-paper dark:bg-night-lamp dark:text-ink border-transparent'
                      : 'bg-paper-beige dark:bg-night-surface border-[#4a3728]/20 dark:border-night-border hover:border-brand-500/60'
                  }`}
                >
                  <Play className="w-3 h-3" />
                  <span>{sc.label}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-7 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-paper-muted dark:text-night-muted">
                  Luật chặn cứng (E1–E7)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {config.aopExport.blockingErrors.map((err) => {
                    const isHit = aopScenario.blockedIds.includes(err.id);
                    return (
                      <div
                        key={err.id}
                        className={`p-2.5 rounded border text-xs transition-all ${
                          isHit
                            ? 'bg-red-600/15 border-red-600/50 text-red-900 dark:text-red-200 ring-1 ring-red-500/40'
                            : 'bg-paper-beige/70 dark:bg-night-surface border-[#4a3728]/15 dark:border-night-border'
                        }`}
                      >
                        <div className="font-extrabold flex items-center gap-1.5">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-ink/10 dark:bg-white/10">
                            {err.id}
                          </span>
                          <span>{err.name}</span>
                        </div>
                        <p className="text-[11px] mt-1 opacity-85">{err.detail}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div className="rounded bg-[#1b1917] text-[#f5efe6] p-3.5 font-mono text-[11px] space-y-1.5 border border-[#4a3728]/40">
                  <div className="flex items-center gap-1.5 text-[#f5d09f] text-[10px] uppercase font-bold pb-1 border-b border-white/10">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Photoshop Preflight Log</span>
                  </div>
                  {aopScenario.logs.map((line) => (
                    <div key={line} className="leading-relaxed break-words">
                      {line}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-paper-text dark:text-night-muted">{aopScenario.summary}</p>
                <div className="space-y-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-paper-muted dark:text-night-muted">
                    6 Cảnh báo nhẹ (W1–W6 · Vẫn cho xuất)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {config.aopExport.warningItems.map((w) => {
                      const isWarn = aopScenario.warnIds.includes(w.id);
                      return (
                        <span
                          key={w.id}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold border ${
                            isWarn
                              ? 'bg-amber-500/20 border-amber-500/50 text-amber-900 dark:text-amber-200'
                              : 'bg-paper-beige dark:bg-night-surface border-[#4a3728]/15 dark:border-night-border opacity-85'
                          }`}
                        >
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                          <span>
                            {w.id}: {w.name}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Takeaways */}
          <div className="proof-card bg-paper dark:bg-night-card p-4 sm:p-5 space-y-3">
            <h4 className="font-heading text-base font-extrabold">Bài học thực chiến</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {config.aopExport.takeaways.map((item) => (
                <div key={item.num} className="space-y-1 border-l-2 border-brand-500 pl-3">
                  <div className="text-xs font-extrabold">
                    <span className="font-mono text-brand-600 dark:text-night-lamp mr-1.5">{item.num}</span>
                    {item.title}
                  </div>
                  <p className="text-xs text-paper-text dark:text-night-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 02: POD MOCKUP RUNNER */}
      {activeTab === 'mockup' && (
        <div className="space-y-8 animate-fade-up">
          {/* Header */}
          <div className="space-y-1.5 max-w-3xl">
            <span className="inline-block px-2.5 py-0.5 bg-ink text-paper dark:bg-night-lamp dark:text-ink text-[11px] font-extrabold uppercase">
              Sub-project 02 · Headless Batch · Harness Gates G1–G6
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold">
              {config.mockupRunner.title}
            </h3>
            <p className="text-sm text-paper-text dark:text-night-muted">
              {config.mockupRunner.subtitle}
            </p>
          </div>

          {/* Real CLI Screenshot Card */}
          <div className="proof-card bg-paper dark:bg-night-card p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp">
                Giao diện chạy thực tế · Windows CLI (1-Click Menu)
              </span>
              <span className="text-[11px] text-paper-muted dark:text-night-muted">
                Bấm để phóng to
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                onZoomImage(
                  '/projects/photoshop-automation/mockup-runner-cli.webp',
                  'Giao diện thực tế POD Mockup Runner CLI (Cre by Tieu_Ngoc): chọn số để chạy hàng loạt, register PSD mới hoặc mở log kiểm lỗi.'
                )
              }
              className="group relative block w-full overflow-hidden rounded-lg border border-[#4a3728]/20 dark:border-night-border bg-[#0c0c0c] cursor-pointer"
            >
              <img
                src="/projects/photoshop-automation/mockup-runner-cli.webp"
                alt="Giao diện thực tế POD Mockup Runner CLI"
                className="w-full h-auto max-h-[380px] object-contain mx-auto group-hover:scale-[1.01] transition-transform duration-300"
              />
              <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-sm bg-ink/85 text-paper">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </button>
            <p className="text-xs text-paper-muted dark:text-night-muted">
              Menu tương tác nhanh: chạy mockup hàng loạt cho folder mới, register PSD mới/vừa sửa, chạy lại toàn bộ (--force) và mở thư mục log kiểm chứng.
            </p>
          </div>

          {/* 4 Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {config.mockupRunner.stats.map((s) => (
              <div
                key={s.tag}
                className="proof-card bg-paper dark:bg-night-card p-4 space-y-1.5 flex flex-col justify-between"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-paper-muted dark:text-night-muted">
                  {s.tag}
                </span>
                <div className={`font-heading text-2xl sm:text-3xl font-extrabold ${statAccentClass(s.accent)}`}>
                  {s.value}
                </div>
                <div className="text-xs font-extrabold">{s.label}</div>
                <p className="text-[11px] leading-relaxed text-paper-text dark:text-night-muted">
                  {s.sub}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Node Pipeline */}
          <div className="space-y-3">
            <h4 className="font-heading text-base font-extrabold">
              Kiến trúc nối tiếp 2 script tách bạch: Chuẩn hóa → Đặt tên → Chạy ngầm
            </h4>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {config.mockupRunner.pipeline.map((node, i) => (
                <div
                  key={node.id}
                  className="proof-card bg-paper-beige dark:bg-night-card p-4 sm:p-5 space-y-3 relative flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp">
                        {node.badge}
                      </span>
                      {i < config.mockupRunner.pipeline.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-brand-500 hidden lg:block" />
                      )}
                    </div>
                    <h5 className="font-heading text-base font-extrabold">{node.title}</h5>
                    <div className="text-[11px] font-mono font-bold px-2 py-1 rounded bg-paper dark:bg-night-surface border border-[#4a3728]/15 dark:border-night-border">
                      {node.subtitle}
                    </div>
                    <p className="text-xs text-paper-text dark:text-night-muted leading-relaxed">
                      {node.painSolved}
                    </p>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-[#4a3728]/15 dark:border-night-border">
                    <div className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                      {node.metric}
                    </div>
                    <ul className="space-y-1 text-[11px] text-paper-text dark:text-night-muted">
                      {node.outputs.map((o) => (
                        <li key={o} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Harness Gates Simulator */}
          <div className="proof-card bg-paper dark:bg-night-card p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Mô phỏng 6 Cổng chặn lỗi tự động (Harness Gates G1–G6)</span>
                </div>
                <p className="text-xs text-paper-text dark:text-night-muted">
                  Chọn kịch bản đầu vào lỗi hoặc hợp lệ để xem cách hệ thống bảo vệ file print trước khi render.
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold font-mono ${
                  mockupScenario.statusType === 'pass'
                    ? 'bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 border border-emerald-600/30'
                    : 'bg-red-600/15 text-red-800 dark:text-red-300 border border-red-600/30'
                }`}
              >
                {mockupScenario.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {config.mockupRunner.scenarios.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setMockupScenarioId(sc.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    sc.id === mockupScenario.id
                      ? 'bg-ink text-paper dark:bg-night-lamp dark:text-ink border-transparent'
                      : 'bg-paper-beige dark:bg-night-surface border-[#4a3728]/20 dark:border-night-border hover:border-brand-500/60'
                  }`}
                >
                  <Play className="w-3 h-3" />
                  <span>{sc.label}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {config.mockupRunner.gates.map((gate) => {
                  const isBlocked = mockupScenario.blockedGates.includes(gate.id);
                  return (
                    <div
                      key={gate.id}
                      className={`p-3 rounded border text-xs transition-all ${
                        isBlocked
                          ? 'bg-red-600/15 border-red-600/50 text-red-900 dark:text-red-200 ring-1 ring-red-500/40'
                          : 'bg-paper-beige/70 dark:bg-night-surface border-[#4a3728]/15 dark:border-night-border'
                      }`}
                    >
                      <div className="font-extrabold flex items-center gap-1.5">
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-ink/10 dark:bg-white/10">
                          {gate.id}
                        </span>
                        <span>{gate.name}</span>
                      </div>
                      <div className="font-semibold mt-1">{gate.rule}</div>
                      <p className="text-[11px] mt-1 opacity-80">{gate.detail}</p>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div className="rounded bg-[#1b1917] text-[#f5efe6] p-3.5 font-mono text-[11px] space-y-1.5 border border-[#4a3728]/40">
                  <div className="text-[#9fe8c2] text-[11px] pb-1.5 border-b border-white/10 break-all">
                    $ {mockupScenario.command}
                  </div>
                  {mockupScenario.logLines.map((line) => (
                    <div key={line} className="leading-relaxed break-words">
                      {line}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-paper-text dark:text-night-muted">{mockupScenario.summary}</p>
              </div>
            </div>
          </div>

          {/* Verified Benchmarks Table */}
          <div className="proof-card bg-paper-beige dark:bg-night-card p-4 sm:p-5 space-y-3 overflow-x-auto">
            <h4 className="font-heading text-base font-extrabold">Bảng đối chiếu độ lệch thực tế (Verified Benchmarks)</h4>
            <table className="w-full text-left text-xs min-w-[560px]">
              <thead>
                <tr className="border-b border-[#4a3728]/20 dark:border-night-border text-[11px] uppercase tracking-wider text-paper-muted dark:text-night-muted">
                  <th className="py-2 pr-3 font-extrabold">Dòng sản phẩm</th>
                  <th className="py-2 pr-3 font-extrabold">Số mảnh</th>
                  <th className="py-2 pr-3 font-extrabold">Engine</th>
                  <th className="py-2 pr-3 font-extrabold">Độ lệch</th>
                  <th className="py-2 font-extrabold">Ghi chú kiểm chứng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4a3728]/10 dark:divide-night-border">
                {config.mockupRunner.benchmarks.map((row) => (
                  <tr key={row.product}>
                    <td className="py-2.5 pr-3 font-extrabold">{row.product}</td>
                    <td className="py-2.5 pr-3">{row.panels}</td>
                    <td className="py-2.5 pr-3 font-mono text-[11px]">{row.engine}</td>
                    <td className="py-2.5 pr-3 font-extrabold text-emerald-700 dark:text-emerald-300">
                      {row.diff}
                    </td>
                    <td className="py-2.5 text-paper-text dark:text-night-muted">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
