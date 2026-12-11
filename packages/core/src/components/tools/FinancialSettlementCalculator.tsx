'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandConfig } from '../../types';
import { ShieldCheckIcon, ScalesOfJusticeIcon, PhoneCallIcon } from '../Icons';

interface FinancialSettlementCalculatorProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
}

export const FinancialSettlementCalculator: React.FC<FinancialSettlementCalculatorProps> = ({
  brand,
  brandVariant = 'alderton',
}) => {
  const isAlderton = brandVariant === 'alderton';

  // Balance sheet state (Form E / Form D81 Categories)
  const [homeNetEquity, setHomeNetEquity] = useState<number>(170000);
  const [otherPropertyEquity, setOtherPropertyEquity] = useState<number>(0);
  const [savingsAndInvestments, setSavingsAndInvestments] = useState<number>(35000);
  const [pensionPotA, setPensionPotA] = useState<number>(140000);
  const [pensionPotB, setPensionPotB] = useState<number>(60000);
  const [jointDebts, setJointDebts] = useState<number>(12000);
  const [splitPercentA, setSplitPercentA] = useState<number>(50);
  const [offsetPensions, setOffsetPensions] = useState<boolean>(false);

  // Totals
  const totalLiquidAndProperty = Math.max(0, homeNetEquity + otherPropertyEquity + savingsAndInvestments - jointDebts);
  const totalPensions = pensionPotA + pensionPotB;
  const totalCombinedPot = totalLiquidAndProperty + totalPensions;

  // Scenario Calculation
  const splitB = 100 - splitPercentA;
  let capitalShareA = 0;
  let capitalShareB = 0;
  let pensionShareA = 0;
  let pensionShareB = 0;

  if (offsetPensions) {
    // Model illustrative pension offsetting: equalize total combined wealth using liquid/property first
    const targetTotalA = Math.round(totalCombinedPot * (splitPercentA / 100));
    const pensionShortfallOrSurplus = targetTotalA - pensionPotA;
    capitalShareA = Math.max(0, Math.min(totalLiquidAndProperty, pensionShortfallOrSurplus));
    capitalShareB = totalLiquidAndProperty - capitalShareA;
    pensionShareA = pensionPotA;
    pensionShareB = pensionPotB;
  } else {
    // Separate splitting of non-pension capital and pension CETVs
    capitalShareA = Math.round(totalLiquidAndProperty * (splitPercentA / 100));
    capitalShareB = totalLiquidAndProperty - capitalShareA;
    pensionShareA = Math.round(totalPensions * (splitPercentA / 100));
    pensionShareB = totalPensions - pensionShareA;
  }

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden">
      {/* Header Banner */}
      <div className={`p-6 sm:p-8 text-white ${isAlderton ? 'bg-slate-950' : 'bg-emerald-950'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
            <ScalesOfJusticeIcon className="w-3.5 h-3.5 text-amber-400" />
            Section 25 Matrimonial Balance Sheet
          </span>
          <span className="text-xs text-slate-300 font-medium">
            Illustrative Scenarios Only
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white mb-2">
          Divorce Financial Settlement Scenario Tool
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          Organise property equity, savings, pension Cash Equivalent Values (CEVs), and debts to visualise illustrative settlement scenarios ahead of financial mediation.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
          <ShieldCheckIcon className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-950 leading-relaxed">
            <strong>Important Guidance Notice:</strong> This tool illustrates arithmetic asset scenarios only and does not predict what a court would award under Section 25 of the Matrimonial Causes Act 1973. Calculations run locally in your browser; zero data is saved.
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label htmlFor="fs-home" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Family Home Net Equity (£)
            </label>
            <input
              id="fs-home"
              type="number"
              min={0}
              step={5000}
              value={homeNetEquity}
              onChange={(e) => setHomeNetEquity(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="fs-other-prop" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Other Property Equity (£)
            </label>
            <input
              id="fs-other-prop"
              type="number"
              min={0}
              step={5000}
              value={otherPropertyEquity}
              onChange={(e) => setOtherPropertyEquity(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="fs-savings" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Savings, ISAs &amp; Investments (£)
            </label>
            <input
              id="fs-savings"
              type="number"
              min={0}
              step={1000}
              value={savingsAndInvestments}
              onChange={(e) => setSavingsAndInvestments(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="fs-pension-a" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Party A Pension CEV (£)
            </label>
            <input
              id="fs-pension-a"
              type="number"
              min={0}
              step={5000}
              value={pensionPotA}
              onChange={(e) => setPensionPotA(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="fs-pension-b" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Party B Pension CEV (£)
            </label>
            <input
              id="fs-pension-b"
              type="number"
              min={0}
              step={5000}
              value={pensionPotB}
              onChange={(e) => setPensionPotB(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="fs-debts" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Non-Mortgage Debts &amp; Loans (£)
            </label>
            <input
              id="fs-debts"
              type="number"
              min={0}
              step={500}
              value={jointDebts}
              onChange={(e) => setJointDebts(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900"
            />
          </div>
        </div>

        {/* Scenario Slider & Offsetting Toggle */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="fs-split" className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Illustrative Overall Division Ratio
            </label>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900 text-amber-300">
              Party A: {splitPercentA}% | Party B: {splitB}%
            </span>
          </div>
          <input
            id="fs-split"
            type="range"
            min={20}
            max={80}
            step={5}
            value={splitPercentA}
            onChange={(e) => setSplitPercentA(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={offsetPensions}
                onChange={(e) => setOffsetPensions(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span>Model Pension Offsetting (keep existing pensions, adjust home/cash equity)</span>
            </label>
            <span className="text-[11px] text-slate-500">
              {offsetPensions ? 'Offsetting mode active' : 'Separate Pension Sharing + Capital Split'}
            </span>
          </div>
        </div>

        {/* Output Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2">
            <div className="text-xs font-bold uppercase text-slate-600">Net Matrimonial Pot</div>
            <div className="text-2xl font-serif font-bold text-slate-950">
              £{totalCombinedPot.toLocaleString()}
            </div>
            <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-200">
              <div className="flex justify-between">
                <span>Property &amp; Liquid:</span>
                <strong>£{totalLiquidAndProperty.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between">
                <span>Combined Pensions:</span>
                <strong>£{totalPensions.toLocaleString()}</strong>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 space-y-2">
            <div className="text-xs font-bold uppercase text-emerald-900">Party A ({splitPercentA}% Model)</div>
            <div className="text-2xl font-serif font-bold text-emerald-950">
              £{(capitalShareA + pensionShareA).toLocaleString()}
            </div>
            <div className="text-xs text-slate-700 space-y-1 pt-2 border-t border-emerald-200">
              <div className="flex justify-between">
                <span>Property &amp; Cash:</span>
                <strong>£{capitalShareA.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between">
                <span>Pension Share:</span>
                <strong>£{pensionShareA.toLocaleString()}</strong>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-amber-50/70 border-2 border-amber-200 space-y-2">
            <div className="text-xs font-bold uppercase text-amber-900">Party B ({splitB}% Model)</div>
            <div className="text-2xl font-serif font-bold text-slate-950">
              £{(capitalShareB + pensionShareB).toLocaleString()}
            </div>
            <div className="text-xs text-slate-700 space-y-1 pt-2 border-t border-amber-200">
              <div className="flex justify-between">
                <span>Property &amp; Cash:</span>
                <strong>£{capitalShareB.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between">
                <span>Pension Share:</span>
                <strong>£{pensionShareB.toLocaleString()}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className={`p-6 rounded-2xl text-center space-y-3 ${isAlderton ? 'bg-slate-900 text-white' : 'bg-emerald-950 text-white'}`}>
          <div className="text-xs uppercase font-bold tracking-widest text-amber-400">
            Turn Your Financial Disclosure into a Consent Order
          </div>
          <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
            An independent FMCA-accredited mediator helps both spouses review Form E disclosure and record proposals into a Memorandum of Understanding ready for a solicitor-drafted Consent Order (Form D81).
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Link
              href="/contact/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition"
            >
              Book Financial MIAM Assessment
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
