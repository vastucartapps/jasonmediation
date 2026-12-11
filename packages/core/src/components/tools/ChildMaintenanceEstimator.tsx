'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { BrandConfig } from '../../types';
import { ShieldCheckIcon, ScalesOfJusticeIcon, PhoneCallIcon } from '../Icons';

interface ChildMaintenanceEstimatorProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
}

type SharedCareBand = 'none' | '52-103' | '104-155' | '156-174' | '175+';

export const ChildMaintenanceEstimator: React.FC<ChildMaintenanceEstimatorProps> = ({
  brand,
  brandVariant = 'alderton',
}) => {
  const isAlderton = brandVariant === 'alderton';

  const [grossAnnualIncome, setGrossAnnualIncome] = useState<number>(42000);
  const [payingChildren, setPayingChildren] = useState<number>(2);
  const [otherRelevantChildren, setOtherRelevantChildren] = useState<number>(0);
  const [sharedCareBand, setSharedCareBand] = useState<SharedCareBand>('52-103');

  const estimate = useMemo(() => {
    const grossWeekly = Math.min(3000, Math.round(grossAnnualIncome / 52));

    // Nil rate (< £7/wk)
    if (grossWeekly < 7) {
      return { weekly: 0, monthly: 0, rateBand: 'Nil Rate (Under £7/week)', grossWeekly };
    }
    // Flat rate (£7-£100/wk)
    if (grossWeekly <= 100) {
      return { weekly: 7, monthly: 30, rateBand: 'Flat Rate (£7/week)', grossWeekly };
    }

    // Deduction for relevant other children living in paying parent's household
    const otherDeductionPct =
      otherRelevantChildren === 0
        ? 0
        : otherRelevantChildren === 1
        ? 0.11
        : otherRelevantChildren === 2
        ? 0.14
        : 0.16;

    const adjustedWeekly = grossWeekly * (1 - otherDeductionPct);

    // Basic & Basic Plus rates
    const basicPct = payingChildren === 1 ? 0.12 : payingChildren === 2 ? 0.16 : 0.19;
    const plusPct = payingChildren === 1 ? 0.09 : payingChildren === 2 ? 0.12 : 0.15;

    let baseWeekly = 0;
    let rateBand = 'Basic Rate';

    if (grossWeekly <= 200) {
      // Reduced rate transition (£100-£200)
      baseWeekly = 7 + (adjustedWeekly - 100) * (payingChildren === 1 ? 0.17 : payingChildren === 2 ? 0.25 : 0.31);
      rateBand = 'Reduced Rate (£100 to £200/week)';
    } else if (adjustedWeekly <= 800) {
      baseWeekly = adjustedWeekly * basicPct;
      rateBand = 'Basic Rate (Up to £800/week)';
    } else {
      baseWeekly = 800 * basicPct + (adjustedWeekly - 800) * plusPct;
      rateBand = 'Basic Plus Rate (£800 to £3,000/week)';
    }

    // Shared care overnight reduction
    let weeklyAfterCare = baseWeekly;
    if (sharedCareBand === '52-103') {
      weeklyAfterCare = baseWeekly * (6 / 7);
    } else if (sharedCareBand === '104-155') {
      weeklyAfterCare = baseWeekly * (5 / 7);
    } else if (sharedCareBand === '156-174') {
      weeklyAfterCare = baseWeekly * (4 / 7);
    } else if (sharedCareBand === '175+') {
      weeklyAfterCare = Math.max(0, baseWeekly * 0.5 - 7 * payingChildren);
    }

    const roundedWeekly = Math.max(0, Math.round(weeklyAfterCare));
    const roundedMonthly = Math.round((roundedWeekly * 52) / 12);

    return {
      weekly: roundedWeekly,
      monthly: roundedMonthly,
      rateBand,
      grossWeekly,
    };
  }, [grossAnnualIncome, payingChildren, otherRelevantChildren, sharedCareBand]);

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden">
      {/* Header Banner */}
      <div className={`p-6 sm:p-8 text-white ${isAlderton ? 'bg-slate-950' : 'bg-emerald-950'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
            <ScalesOfJusticeIcon className="w-3.5 h-3.5 text-amber-400" />
            DWP CMS Statutory Formula Guide
          </span>
          <span className="text-xs text-slate-300 font-medium">
            England &amp; Wales Benchmark
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white mb-2">
          UK Child Maintenance Estimator (CMS Formula)
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          Explore indicative weekly and monthly child maintenance benchmarks using standard Child Maintenance Service (CMS) income bands and overnight shared-care deductions.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <ShieldCheckIcon className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Statutory Reference Notice:</strong> This estimator illustrates standard CMS bands for mediation preparation. For an official statutory assessment (which incorporates HMRC pension deductions and special expenses), refer to the official{' '}
            <a
              href="https://www.gov.uk/calculate-child-maintenance"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-slate-900"
            >
              GOV.UK Child Maintenance Calculator
            </a>.
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="cms-income" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              1. Paying Parent Gross Annual Income (£)
            </label>
            <input
              id="cms-income"
              type="number"
              min={0}
              max={250000}
              step={1000}
              value={grossAnnualIncome}
              onChange={(e) => setGrossAnnualIncome(Number(e.target.value) || 0)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
            />
            <span className="block text-[11px] text-slate-500">
              Gross weekly equivalent: £{estimate.grossWeekly.toLocaleString()}/week (CMS cap is £3,000/week)
            </span>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              2. Qualifying Children Covered
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPayingChildren(num)}
                  className={`py-2.5 rounded-xl border text-xs font-bold transition ${
                    payingChildren === num
                      ? isAlderton
                        ? 'bg-slate-900 text-amber-400 border-slate-900'
                        : 'bg-emerald-950 text-amber-300 border-emerald-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {num === 3 ? '3+ Children' : `${num} Child${num > 1 ? 'ren' : ''}`}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              3. Shared Care Overnights (Per Year)
            </span>
            <select
              aria-label="Shared Care Overnights Per Year"
              value={sharedCareBand}
              onChange={(e) => setSharedCareBand(e.target.value as SharedCareBand)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 bg-white"
            >
              <option value="none">Fewer than 52 nights (0% reduction)</option>
              <option value="52-103">52 to 103 nights (1/7th reduction)</option>
              <option value="104-155">104 to 155 nights (2/7ths reduction)</option>
              <option value="156-174">156 to 174 nights (3/7ths reduction)</option>
              <option value="175+">175+ nights / 50-50 shared care (50% + £7/child)</option>
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              4. Other Relevant Children in Paying Household
            </span>
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setOtherRelevantChildren(n)}
                  className={`py-2.5 rounded-xl border text-xs font-bold transition ${
                    otherRelevantChildren === n
                      ? isAlderton
                        ? 'bg-slate-900 text-amber-400 border-slate-900'
                        : 'bg-emerald-950 text-amber-300 border-emerald-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {n === 3 ? '3+' : n}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-emerald-50/70 border-2 border-emerald-300 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 block">
              Indicative Monthly Maintenance
            </span>
            <div className="text-3xl sm:text-4xl font-serif font-bold text-emerald-950">
              £{estimate.monthly.toLocaleString()}
              <span className="text-xs font-sans text-slate-600 font-normal ml-2">/ month</span>
            </div>
            <div className="text-xs text-slate-700 font-medium pt-1">
              Equivalent to £{estimate.weekly.toLocaleString()} per week
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
              CMS Calculation Tier Applied
            </span>
            <div className="text-lg font-serif font-bold text-slate-950">
              {estimate.rateBand}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Parents may agree a Family-Based Arrangement in mediation tailored to school uniforms, activities, or housing contributions.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className={`p-6 rounded-2xl text-center space-y-3 ${isAlderton ? 'bg-slate-900 text-white' : 'bg-emerald-950 text-white'}`}>
          <div className="text-xs uppercase font-bold tracking-widest text-amber-400">
            Structure a Practical Family-Based Arrangement
          </div>
          <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
            Discuss child maintenance, school costs, and shared-care rotas constructively with an independent FMCA-accredited mediator.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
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
