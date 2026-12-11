'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { BrandConfig } from '../../types';
import { ShieldCheckIcon, CalendarClockIcon, PhoneCallIcon, CheckCircleIcon } from '../Icons';

interface ChildArrangementsPlannerProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
}

type CyclePattern = 'alternating-weeks' | '2-2-3' | '2-2-5-5' | 'alt-weekend-midweek';
type HolidaySplit = 'equal-split' | 'alternating-blocks' | 'week-about-summer';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Returns 14-element array of 'A' | 'B' representing which parent has overnight care
const PATTERNS: Record<
  CyclePattern,
  {
    label: string;
    subtitle: string;
    nights: ('A' | 'B')[];
    handoversPerFortnight: number;
  }
> = {
  'alternating-weeks': {
    label: 'Week On / Week Off (7/7)',
    subtitle: 'Minimal handovers; often suits older primary or secondary children.',
    nights: ['A', 'A', 'A', 'A', 'A', 'A', 'A', 'B', 'B', 'B', 'B', 'B', 'B', 'B'],
    handoversPerFortnight: 2,
  },
  '2-2-3': {
    label: '2-2-3 Rotation (50/50)',
    subtitle: 'Short gaps between seeing each parent; often preferred for younger children.',
    nights: ['A', 'A', 'B', 'B', 'A', 'A', 'A', 'B', 'B', 'A', 'A', 'B', 'B', 'B'],
    handoversPerFortnight: 6,
  },
  '2-2-5-5': {
    label: '2-2-5-5 Fixed Days (50/50)',
    subtitle: 'Fixed Mon/Tue (Parent A) and Wed/Thu (Parent B) with alternating Fri-Sun weekends.',
    nights: ['A', 'A', 'B', 'B', 'A', 'A', 'A', 'A', 'A', 'B', 'B', 'B', 'B', 'B'],
    handoversPerFortnight: 4,
  },
  'alt-weekend-midweek': {
    label: 'Every Other Weekend + Midweek (10/4)',
    subtitle: 'Primary weekday base with regular midweek overnight and alternate long weekends.',
    nights: ['A', 'A', 'B', 'A', 'B', 'B', 'B', 'A', 'A', 'B', 'A', 'A', 'A', 'A'],
    handoversPerFortnight: 6,
  },
};

export const ChildArrangementsPlanner: React.FC<ChildArrangementsPlannerProps> = ({
  brand,
  brandVariant = 'alderton',
}) => {
  const isAlderton = brandVariant === 'alderton';

  const [pattern, setPattern] = useState<CyclePattern>('2-2-5-5');
  const [parentALabel, setParentALabel] = useState<string>('Parent A');
  const [parentBLabel, setParentBLabel] = useState<string>('Parent B');
  const [handoverLocation, setHandoverLocation] = useState<string>('School / Nursery gates');
  const [holidaySplit, setHolidaySplit] = useState<HolidaySplit>('equal-split');
  const [christmasAlt, setChristmasAlt] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const selected = PATTERNS[pattern];

  const stats = useMemo(() => {
    const aNights = selected.nights.filter((n) => n === 'A').length;
    const bNights = 14 - aNights;
    const annualA = Math.round((aNights / 14) * 365);
    const annualB = 365 - annualA;
    return {
      aNights,
      bNights,
      aPercent: Math.round((aNights / 14) * 100),
      bPercent: Math.round((bNights / 14) * 100),
      annualA,
      annualB,
    };
  }, [selected]);

  const handleCopySummary = () => {
    const holidayDesc =
      holidaySplit === 'equal-split'
        ? '50/50 split of school half-terms and summer weeks'
        : holidaySplit === 'alternating-blocks'
        ? 'Two-week summer blocks per parent with split half-terms'
        : 'Alternating single weeks throughout summer holidays';

    const text = [
      `DRAFT PARENTING SCHEDULE PROPOSAL (${brand.brandName})`,
      `Term-Time Pattern: ${selected.label}`,
      `Fortnight Split: ${parentALabel} (${stats.aNights} nights / ${stats.aPercent}%) | ${parentBLabel} (${stats.bNights} nights / ${stats.bPercent}%)`,
      `Estimated Annual Overnights: ${parentALabel} ~${stats.annualA} | ${parentBLabel} ~${stats.annualB}`,
      `Handovers per Fortnight: ${selected.handoversPerFortnight} (Primary point: ${handoverLocation})`,
      `School Holidays: ${holidayDesc}`,
      `Christmas / Festive Period: ${christmasAlt ? 'Alternating Christmas Eve/Day and New Year annually' : 'Fixed annual split'}`,
      `Note: Illustrative planning proposal for discussion with an independent FMCA mediator.`,
    ].join('\n');

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden">
      {/* Header Banner */}
      <div className={`p-6 sm:p-8 text-white ${isAlderton ? 'bg-slate-950' : 'bg-emerald-950'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
            <CalendarClockIcon className="w-3.5 h-3.5 text-amber-400" />
            Section 8 Parenting Planner
          </span>
          <span className="text-xs text-slate-300 font-medium">
            100% Client-Side &amp; Confidential
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white mb-2">
          Child Arrangements &amp; Shared Parenting Planner
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          Visualise a 14-day term-time cycle, overnight counts, school handovers, and holiday allocations before entering family mediation.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <ShieldCheckIcon className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Strict Client Privacy Notice:</strong> All parenting schedules are generated in your browser. Zero names, child details, or calendar choices are transmitted or stored.
          </p>
        </div>

        {/* Pattern Selector */}
        <div className="space-y-3">
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            1. Select 14-Day Term-Time Rota Model
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(Object.keys(PATTERNS) as CyclePattern[]).map((key) => {
              const p = PATTERNS[key];
              const active = pattern === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPattern(key)}
                  className={`p-4 rounded-2xl border-2 text-left transition ${
                    active
                      ? isAlderton
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                        : 'bg-emerald-950 text-white border-emerald-900 shadow-md'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className={`text-sm font-bold mb-1 ${active ? 'text-amber-300' : 'text-slate-900'}`}>
                    {p.label}
                  </div>
                  <div className={`text-xs leading-relaxed ${active ? 'text-slate-200' : 'text-slate-600'}`}>
                    {p.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Labels & Logistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="parent-a" className="block text-xs font-bold text-slate-700 mb-1">
              Parent A Label
            </label>
            <input
              id="parent-a"
              type="text"
              maxLength={24}
              value={parentALabel}
              onChange={(e) => setParentALabel(e.target.value || 'Parent A')}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="parent-b" className="block text-xs font-bold text-slate-700 mb-1">
              Parent B Label
            </label>
            <input
              id="parent-b"
              type="text"
              maxLength={24}
              value={parentBLabel}
              onChange={(e) => setParentBLabel(e.target.value || 'Parent B')}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="handover-point" className="block text-xs font-bold text-slate-700 mb-1">
              Primary Handover Point
            </label>
            <select
              id="handover-point"
              value={handoverLocation}
              onChange={(e) => setHandoverLocation(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 bg-white"
            >
              <option value="School / Nursery gates">School / Nursery gates</option>
              <option value="Midway neutral venue">Midway neutral venue</option>
              <option value="Kerbside at parent residence">Kerbside at parent residence</option>
              <option value="Grandparent / trusted relative">Grandparent / trusted relative</option>
            </select>
          </div>
          <div>
            <label htmlFor="holiday-split" className="block text-xs font-bold text-slate-700 mb-1">
              School Holiday Structure
            </label>
            <select
              id="holiday-split"
              value={holidaySplit}
              onChange={(e) => setHolidaySplit(e.target.value as HolidaySplit)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 bg-white"
            >
              <option value="equal-split">Equal 50/50 split</option>
              <option value="alternating-blocks">2-week summer blocks</option>
              <option value="week-about-summer">Alternating single weeks</option>
            </select>
          </div>
        </div>

        {/* 14-Day Visual Schedule Grid */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              2. Visual 14-Day Care Schedule
            </span>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={christmasAlt}
                onChange={(e) => setChristmasAlt(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Alternate Christmas &amp; New Year annually</span>
            </label>
          </div>

          {[0, 1].map((weekIdx) => (
            <div key={weekIdx} className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Week {weekIdx + 1}
              </div>
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {DAYS.map((day, dIdx) => {
                  const holder = selected.nights[weekIdx * 7 + dIdx];
                  const isA = holder === 'A';
                  return (
                    <div
                      key={day}
                      className={`p-2 sm:p-3 rounded-xl border text-center ${
                        isA
                          ? 'bg-amber-50 border-amber-300 text-amber-950'
                          : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      }`}
                    >
                      <div className="text-[10px] font-bold uppercase opacity-70">{day}</div>
                      <div className="text-xs font-bold mt-1 truncate">
                        {isA ? parentALabel : parentBLabel}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Metrics Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-amber-50/80 border-2 border-amber-200">
            <div className="text-xs font-bold uppercase text-amber-900">{parentALabel} Overnights</div>
            <div className="text-2xl font-serif font-bold text-slate-950 mt-1">
              {stats.aNights} / 14 nights ({stats.aPercent}%)
            </div>
            <div className="text-xs text-slate-700 mt-1">Approx. {stats.annualA} nights per year</div>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/80 border-2 border-emerald-200">
            <div className="text-xs font-bold uppercase text-emerald-900">{parentBLabel} Overnights</div>
            <div className="text-2xl font-serif font-bold text-slate-950 mt-1">
              {stats.bNights} / 14 nights ({stats.bPercent}%)
            </div>
            <div className="text-xs text-slate-700 mt-1">Approx. {stats.annualB} nights per year</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200">
            <div className="text-xs font-bold uppercase text-slate-700">Handover Frequency</div>
            <div className="text-2xl font-serif font-bold text-slate-950 mt-1">
              {selected.handoversPerFortnight} transitions
            </div>
            <div className="text-xs text-slate-700 mt-1">Per 14-day cycle via {handoverLocation}</div>
          </div>
        </div>

        {/* Action Banner */}
        <div className={`p-6 rounded-2xl text-center space-y-3 ${isAlderton ? 'bg-slate-900 text-white' : 'bg-emerald-950 text-white'}`}>
          <div className="text-xs uppercase font-bold tracking-widest text-amber-400">
            Next Step for Your Parenting Plan
          </div>
          <p className="text-xs sm:text-sm text-slate-200 max-w-xl mx-auto leading-relaxed">
            Copy this draft schedule summary to bring to an individual MIAM assessment with an independent FMCA-accredited mediator.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopySummary}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-slate-950 hover:bg-slate-100 font-bold text-xs shadow-sm transition"
            >
              <CheckCircleIcon className="w-4 h-4 text-emerald-600" />
              <span>{copied ? 'Schedule Summary Copied' : 'Copy Draft Proposal Summary'}</span>
            </button>
            <Link
              href="/contact/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition"
            >
              Book MIAM Assessment
            </Link>
            <a
              href={`tel:${brand.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition"
            >
              <PhoneCallIcon className="w-3.5 h-3.5 text-amber-400" />
              <span data-cmd-contact="phone">{brand.formattedPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
