'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandConfig } from '../../types';
import { ShieldCheckIcon, PhoneCallIcon, AwardSealIcon, BuildingOfficeIcon } from '../Icons';

interface HomeEquityCalculatorProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
}

export const HomeEquityCalculator: React.FC<HomeEquityCalculatorProps> = ({
  brand,
  brandVariant = 'alderton',
}) => {
  const isAlderton = brandVariant === 'alderton';

  // Calculator state
  const [propertyValue, setPropertyValue] = useState<number>(350000);
  const [mortgageBalance, setMortgageBalance] = useState<number>(180000);
  const [securedLoans, setSecuredLoans] = useState<number>(0);
  const [agentFeePercent, setAgentFeePercent] = useState<number>(1.2);
  const [legalConveyancing, setLegalConveyancing] = useState<number>(1500);
  const [splitPercentA, setSplitPercentA] = useState<number>(50);

  // Computed values
  const grossEquity = Math.max(0, propertyValue - mortgageBalance - securedLoans);
  const estateAgentCost = Math.round((propertyValue * (agentFeePercent / 100)) * 1.2); // includes 20% VAT
  const totalDeductions = estateAgentCost + legalConveyancing;
  const netDivisibleEquity = Math.max(0, grossEquity - totalDeductions);

  const sharePartyA = Math.round(netDivisibleEquity * (splitPercentA / 100));
  const sharePartyB = netDivisibleEquity - sharePartyA;
  const splitPercentB = 100 - splitPercentA;

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden">
      {/* Header Banner */}
      <div className={`p-6 sm:p-8 text-white ${
        isAlderton ? 'bg-slate-950' : 'bg-emerald-950'
      }`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
            <BuildingOfficeIcon className="w-3.5 h-3.5 text-amber-400" />
            Financial Separation Tool
          </span>
          <span className="text-xs text-slate-300 font-medium">
            100% Client-Side &amp; Confidential
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white mb-2">
          Family Home Equity &amp; Division Calculator
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          Model realistic net equity in the family home by deducting mortgage redemption and conveyancing fees. Explore division scenarios to prepare for financial mediation without conflict.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        {/* Privacy Callout */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <ShieldCheckIcon className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Strict Client Privacy Notice:</strong> All calculations are processed locally in your web browser. No financial figures, mortgage details, or property valuations are transmitted over the internet or stored on our servers.
          </p>
        </div>

        {/* Input Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Estimated Property Value */}
          <div className="space-y-1.5">
            <label htmlFor="property-value" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Estimated Market Value (£)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-slate-500 font-bold text-sm">£</span>
              <input
                id="property-value"
                type="number"
                min={0}
                step={5000}
                value={propertyValue}
                onChange={(e) => setPropertyValue(Number(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <span className="text-[11px] text-slate-500">Estate agent valuation average</span>
          </div>

          {/* Outstanding Mortgage Balance */}
          <div className="space-y-1.5">
            <label htmlFor="mortgage-balance" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Mortgage Redemption Balance (£)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-slate-500 font-bold text-sm">£</span>
              <input
                id="mortgage-balance"
                type="number"
                min={0}
                step={1000}
                value={mortgageBalance}
                onChange={(e) => setMortgageBalance(Number(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <span className="text-[11px] text-slate-500">Current redemption statement</span>
          </div>

          {/* Secured Loans / Charges */}
          <div className="space-y-1.5">
            <label htmlFor="secured-loans" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Other Secured Loans / Charges (£)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-slate-500 font-bold text-sm">£</span>
              <input
                id="secured-loans"
                type="number"
                min={0}
                step={500}
                value={securedLoans}
                onChange={(e) => setSecuredLoans(Number(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <span className="text-[11px] text-slate-500">Home improvement loans or charges</span>
          </div>

          {/* Estate Agent Commission */}
          <div className="space-y-1.5">
            <label htmlFor="agent-fee" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Estate Agent Fee (% + VAT)
            </label>
            <div className="relative">
              <input
                id="agent-fee"
                type="number"
                min={0}
                max={5}
                step={0.1}
                value={agentFeePercent}
                onChange={(e) => setAgentFeePercent(Number(e.target.value) || 0)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <span className="text-[11px] text-slate-500">Typically 1.0% – 1.5% (+ VAT)</span>
          </div>

          {/* Legal / Conveyancing */}
          <div className="space-y-1.5">
            <label htmlFor="conveyancing" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Conveyancing / Legal Fees (£)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-slate-500 font-bold text-sm">£</span>
              <input
                id="conveyancing"
                type="number"
                min={0}
                step={100}
                value={legalConveyancing}
                onChange={(e) => setLegalConveyancing(Number(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <span className="text-[11px] text-slate-500">Sale or transfer of equity legal fees</span>
          </div>

          {/* Division Split Quick Presets */}
          <div className="space-y-1.5">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Division Preset
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[50, 60, 70].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSplitPercentA(preset)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition border ${
                    splitPercentA === preset
                      ? isAlderton
                        ? 'bg-slate-900 text-amber-400 border-slate-900'
                        : 'bg-emerald-900 text-amber-300 border-emerald-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {preset} / {100 - preset}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-slate-500">Common illustrative divisions</span>
          </div>
        </div>

        {/* Custom Split Slider */}
        <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="flex justify-between items-center text-xs font-bold text-slate-800">
            <span>Custom Split Ratio:</span>
            <span className="text-amber-700 font-mono text-sm">
              Party A: {splitPercentA}% | Party B: {splitPercentB}%
            </span>
          </div>
          <input
            id="split-slider"
            aria-label="Adjust percentage split between Party A and Party B"
            type="range"
            min={0}
            max={100}
            step={5}
            value={splitPercentA}
            onChange={(e) => setSplitPercentA(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
          />
        </div>

        {/* Results Summary Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {/* Net Equity Total Card */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">
              Net Divisible Family Equity
            </span>
            <div className="text-3xl font-serif font-bold text-white">
              £{netDivisibleEquity.toLocaleString()}
            </div>
            <div className="space-y-1.5 text-xs text-slate-300 border-t border-slate-800 pt-3">
              <div className="flex justify-between">
                <span>Gross Property Equity:</span>
                <span className="font-semibold text-white">£{grossEquity.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Estate Agent ({agentFeePercent}% + VAT):</span>
                <span className="font-semibold text-rose-300">-£{estateAgentCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Legal &amp; Conveyancing:</span>
                <span className="font-semibold text-rose-300">-£{legalConveyancing.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Party A Share */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50/70 to-white border-2 border-emerald-300 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Party A Share ({splitPercentA}%)
              </span>
              <AwardSealIcon className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-serif font-bold text-emerald-950">
              £{sharePartyA.toLocaleString()}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed border-t border-emerald-200/70 pt-3">
              Estimated net cash release or capital to be offset against mortgage borrowing capacity or pension assets.
            </p>
          </div>

          {/* Party B Share */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50/70 to-white border-2 border-blue-300 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
                Party B Share ({splitPercentB}%)
              </span>
              <AwardSealIcon className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-3xl font-serif font-bold text-blue-950">
              £{sharePartyB.toLocaleString()}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed border-t border-blue-200/70 pt-3">
              Estimated net capital sum for rehousing or offset against other matrimonial assets in financial mediation.
            </p>
          </div>
        </div>

        {/* Statutory Legal Context Callout */}
        <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs text-slate-700 space-y-2">
          <strong className="text-amber-900 font-bold block text-sm">
            Statutory Principles: Section 25, Matrimonial Causes Act 1973
          </strong>
          <p className="leading-relaxed">
            In English family law, there is no automatic 50/50 entitlement to home equity. Under Section 25 of the Matrimonial Causes Act 1973, the first consideration is always the welfare and housing needs of any dependent children. Factors such as mortgage borrowing capacity, individual earning powers, and pension values are balanced together during mediation to agree a practical settlement.
          </p>
        </div>

        {/* CTA Banner */}
        <div className={`p-6 rounded-2xl text-center space-y-3 ${
          isAlderton ? 'bg-slate-900 text-white' : 'bg-emerald-950 text-white'
        }`}>
          <div className="text-xs uppercase font-bold tracking-widest text-amber-400">
            Resolve Financial Settlements Calmly
          </div>
          <div className="text-xl sm:text-2xl font-serif font-bold text-white">
            Discuss Property Division in Accredited Mediation
          </div>
          <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
            Avoid spending thousands on contested court litigation. An FMCA-accredited mediator helps both parties reach a balanced, enforceable financial settlement agreement.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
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

        {/* Statutory Verified Disclaimer */}
        <div className="pt-2 text-center">
          <p className="text-[11px] text-slate-600 leading-relaxed max-w-3xl mx-auto italic">
            <strong>Data Verification &amp; Statutory Disclaimer:</strong> Data verified &amp; last updated: 14-11-2026. This calculator provides illustrative figures only and does not constitute formal legal or financial advice. True mortgage redemption penalties, early repayment charges (ERCs), and conveyancing disbursements vary. A qualified FMCA mediator will review complete Form E disclosures during financial mediation.
          </p>
        </div>
      </div>
    </div>
  );
};
