'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { BrandConfig } from '../../types';
import { ShieldCheckIcon, CheckCircleIcon, PhoneCallIcon } from '../Icons';

interface PreparationChecklistGeneratorProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
}

type ChecklistTrack = 'children' | 'finances' | 'both';

interface ChecklistItem {
  id: string;
  category: string;
  label: string;
  tracks: ChecklistTrack[];
  requiresProperty?: boolean;
  requiresPensions?: boolean;
  requiresBusiness?: boolean;
}

const ITEMS: ChecklistItem[] = [
  {
    id: 'photo-id',
    category: 'Identity & MIAM Screening',
    label: 'Photo identification (passport or driving licence) for your private MIAM assessment',
    tracks: ['children', 'finances', 'both'],
  },
  {
    id: 'court-orders',
    category: 'Identity & MIAM Screening',
    label: 'Copies of any existing family court orders, injunctions, or written parenting agreements',
    tracks: ['children', 'finances', 'both'],
  },
  {
    id: 'ex-contact',
    category: 'Identity & MIAM Screening',
    label: 'Up-to-date postal address, email, or phone number for inviting the other participant (only if you choose to proceed)',
    tracks: ['children', 'finances', 'both'],
  },
  {
    id: 'term-dates',
    category: 'Child Arrangements',
    label: 'School term dates, inset days, and after-school club timetables for the next 12 months',
    tracks: ['children', 'both'],
  },
  {
    id: 'draft-rota',
    category: 'Child Arrangements',
    label: 'Your preferred weekday, weekend, and holiday rotation ideas (plus fallback travel/handover options)',
    tracks: ['children', 'both'],
  },
  {
    id: 'passports-docs',
    category: 'Child Arrangements',
    label: 'Current status of children’s passports and any planned overseas family holidays',
    tracks: ['children', 'both'],
  },
  {
    id: 'bank-statements',
    category: 'Financial Disclosure (Form E Guide)',
    label: '12 months of statements for all personal and joint current accounts, savings accounts, and ISAs',
    tracks: ['finances', 'both'],
  },
  {
    id: 'income-proof',
    category: 'Financial Disclosure (Form E Guide)',
    label: 'Last 3 payslips, latest P60, and details of bonuses or benefits (or last 2 years SA302 tax calculations)',
    tracks: ['finances', 'both'],
  },
  {
    id: 'debts-schedule',
    category: 'Financial Disclosure (Form E Guide)',
    label: 'Latest statements for credit cards, personal loans, car finance, or buy-now-pay-later commitments',
    tracks: ['finances', 'both'],
  },
  {
    id: 'property-valuation',
    category: 'Property & Mortgage Documents',
    label: '2 to 3 written estate agent market appraisals and current mortgage redemption statement (including early repayment charges)',
    tracks: ['finances', 'both'],
    requiresProperty: true,
  },
  {
    id: 'borrowing-capacity',
    category: 'Property & Mortgage Documents',
    label: 'Mortgage broker "Decision in Principle" confirming each spouse’s solo re-mortgaging capacity',
    tracks: ['finances', 'both'],
    requiresProperty: true,
  },
  {
    id: 'pension-cevs',
    category: 'Pensions & Retirement Assets',
    label: 'Up-to-date Cash Equivalent Transfer Value (CETV / CEV) statements for every workplace and private pension',
    tracks: ['finances', 'both'],
    requiresPensions: true,
  },
  {
    id: 'business-accounts',
    category: 'Business & Self-Employment',
    label: 'Last 2 years of statutory company accounts, balance sheets, and accountant valuation summary',
    tracks: ['finances', 'both'],
    requiresBusiness: true,
  },
];

export const PreparationChecklistGenerator: React.FC<PreparationChecklistGeneratorProps> = ({
  brand,
  brandVariant = 'alderton',
}) => {
  const isAlderton = brandVariant === 'alderton';

  const [track, setTrack] = useState<ChecklistTrack>('both');
  const [hasProperty, setHasProperty] = useState<boolean>(true);
  const [hasPensions, setHasPensions] = useState<boolean>(true);
  const [hasBusiness, setHasBusiness] = useState<boolean>(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<boolean>(false);

  const activeItems = useMemo(() => {
    return ITEMS.filter((item) => {
      if (!item.tracks.includes(track)) return false;
      if (item.requiresProperty && !hasProperty) return false;
      if (item.requiresPensions && !hasPensions) return false;
      if (item.requiresBusiness && !hasBusiness) return false;
      return true;
    });
  }, [track, hasProperty, hasPensions, hasBusiness]);

  const completedCount = activeItems.filter((i) => checkedIds[i.id]).length;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = () => {
    const lines = [
      `MEDIATION PREPARATION CHECKLIST (${brand.brandName})`,
      ...activeItems.map((i) => `[${checkedIds[i.id] ? 'x' : ' '}] ${i.category}: ${i.label}`),
    ];
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines.join('\n')).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden">
      <div className={`p-6 sm:p-8 text-white ${isAlderton ? 'bg-slate-950' : 'bg-emerald-950'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
            <CheckCircleIcon className="w-3.5 h-3.5 text-amber-400" />
            FMC Session Readiness Toolkit
          </span>
          <span className="text-xs text-slate-300 font-medium">
            {completedCount} of {activeItems.length} items ready
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white mb-2">
          Mediation Preparation Checklist Generator
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          Select your dispute areas below to generate a tailored document and preparation checklist before your MIAM or first joint session.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <ShieldCheckIcon className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Client-Side Privacy:</strong> Your checklist selections stay strictly in your current browser tab and are never uploaded or saved.
          </p>
        </div>

        {/* Dispute Selector */}
        <div className="space-y-3">
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            1. Matter Under Discussion
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['children', 'Child Arrangements'],
                ['finances', 'Finances & Property'],
                ['both', 'All-Issues (Both)'],
              ] as [ChecklistTrack, string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setTrack(val)}
                className={`p-3 rounded-xl border text-xs font-bold transition ${
                  track === val
                    ? isAlderton
                      ? 'bg-slate-900 text-amber-400 border-slate-900'
                      : 'bg-emerald-950 text-amber-300 border-emerald-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {track !== 'children' && (
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-slate-700">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasProperty}
                  onChange={(e) => setHasProperty(e.target.checked)}
                />
                <span>Include Property / Mortgage</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasPensions}
                  onChange={(e) => setHasPensions(e.target.checked)}
                />
                <span>Include Pensions (CETVs)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasBusiness}
                  onChange={(e) => setHasBusiness(e.target.checked)}
                />
                <span>Include Business / Self-Employment</span>
              </label>
            </div>
          )}
        </div>

        {/* Checklist Items */}
        <div className="space-y-2.5">
          {activeItems.map((item) => {
            const done = !!checkedIds[item.id];
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                  done ? 'bg-emerald-50/70 border-emerald-300' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 rounded border-slate-300"
                />
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    {item.category}
                  </span>
                  <span className={`text-xs sm:text-sm font-medium ${done ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                    {item.label}
                  </span>
                </div>
              </label>
            );
          })}
        </div>

        {/* Action Banner */}
        <div className={`p-6 rounded-2xl text-center space-y-3 ${isAlderton ? 'bg-slate-900 text-white' : 'bg-emerald-950 text-white'}`}>
          <div className="text-xs uppercase font-bold tracking-widest text-amber-400">
            Ready to Start?
          </div>
          <p className="text-xs text-slate-300 max-w-xl mx-auto">
            Note: You do NOT need every financial document ready for your initial MIAM assessment. Simply bring photo ID and an overview of your situation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className="w-full sm:w-auto px-5 py-3 rounded-full bg-white text-slate-950 hover:bg-slate-100 font-bold text-xs shadow-sm transition"
            >
              {copied ? 'Checklist Copied' : 'Copy My Checklist'}
            </button>
            <Link
              href="/contact/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition"
            >
              Book Individual MIAM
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
