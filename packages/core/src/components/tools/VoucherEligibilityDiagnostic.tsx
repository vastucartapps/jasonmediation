'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandConfig } from '../../types';
import { AwardSealIcon, CheckCircleIcon, XCircleIcon, PhoneCallIcon, ShieldCheckIcon } from '../Icons';

interface VoucherEligibilityDiagnosticProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
}

export const VoucherEligibilityDiagnostic: React.FC<VoucherEligibilityDiagnosticProps> = ({
  brand,
  brandVariant = 'alderton',
}) => {
  const isAlderton = brandVariant === 'alderton';

  // Diagnostic questions state
  const [involvesChildren, setInvolvesChildren] = useState<boolean | null>(null);
  const [disputeType, setDisputeType] = useState<'child-arrangements' | 'finances-with-children' | 'finances-only' | null>(null);
  const [previouslyClaimed, setPreviouslyClaimed] = useState<boolean | null>(null);
  const [willingToMediate, setWillingToMediate] = useState<boolean | null>(null);

  // Diagnostic logic
  const isComplete = involvesChildren !== null && disputeType !== null && previouslyClaimed !== null && willingToMediate !== null;
  const isEligible = involvesChildren === true && disputeType !== 'finances-only' && previouslyClaimed === false && willingToMediate === true;

  const resetDiagnostic = () => {
    setInvolvesChildren(null);
    setDisputeType(null);
    setPreviouslyClaimed(null);
    setWillingToMediate(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden">
      {/* Header Banner */}
      <div className={`p-6 sm:p-8 text-white ${
        isAlderton ? 'bg-slate-950' : 'bg-emerald-950'
      }`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
            <AwardSealIcon className="w-3.5 h-3.5 text-amber-400" />
            Ministry of Justice Scheme
          </span>
          <span className="text-xs text-slate-300 font-medium">
            Non-Means-Tested £500 Grant
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white mb-2">
          Family Mediation Voucher Eligibility Checker
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          The UK Government provides up to £500 towards mediation costs for eligible disputes involving children. Complete this 60-second statutory diagnostic to check if your family qualifies.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        {/* Step-by-step diagnostic questions */}
        <div className="space-y-6">
          {/* Question 1 */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center">1</span>
              <h3 className="text-sm font-bold text-slate-900">
                Does your dispute involve arrangements for children?
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              For example, where children live, contact schedules, school holiday rotas, or financial child maintenance.
            </p>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setInvolvesChildren(true);
                  if (disputeType === 'finances-only') setDisputeType('child-arrangements');
                }}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition border ${
                  involvesChildren === true
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Yes, involves children
              </button>
              <button
                type="button"
                onClick={() => {
                  setInvolvesChildren(false);
                  setDisputeType('finances-only');
                }}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition border ${
                  involvesChildren === false
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                No, purely finances / property
              </button>
            </div>
          </div>

          {/* Question 2 */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center">2</span>
              <h3 className="text-sm font-bold text-slate-900">
                What is the primary matter in dispute?
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setDisputeType('child-arrangements');
                  setInvolvesChildren(true);
                }}
                className={`p-3 rounded-xl text-xs font-bold transition border text-left ${
                  disputeType === 'child-arrangements'
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Child Arrangements Only
                <span className="block font-normal text-[11px] opacity-80 mt-1">Living arrangements &amp; contact</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDisputeType('finances-with-children');
                  setInvolvesChildren(true);
                }}
                className={`p-3 rounded-xl text-xs font-bold transition border text-left ${
                  disputeType === 'finances-with-children'
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Finances with Children
                <span className="block font-normal text-[11px] opacity-80 mt-1">Child support &amp; housing</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDisputeType('finances-only');
                  setInvolvesChildren(false);
                }}
                className={`p-3 rounded-xl text-xs font-bold transition border text-left ${
                  disputeType === 'finances-only'
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Pure Finances Only
                <span className="block font-normal text-[11px] opacity-80 mt-1">No children involved</span>
              </button>
            </div>
          </div>

          {/* Question 3 */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center">3</span>
              <h3 className="text-sm font-bold text-slate-900">
                Has either party previously received a £500 MoJ voucher for this dispute?
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              The Ministry of Justice grant is limited to one £500 voucher per family case.
            </p>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setPreviouslyClaimed(false)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition border ${
                  previouslyClaimed === false
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                No, never claimed before
              </button>
              <button
                type="button"
                onClick={() => setPreviouslyClaimed(true)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition border ${
                  previouslyClaimed === true
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Yes, already claimed £500
              </button>
            </div>
          </div>

          {/* Question 4 */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center">4</span>
              <h3 className="text-sm font-bold text-slate-900">
                Are you willing to attempt joint mediation if assessed as suitable?
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              Vouchers are allocated to support joint sessions following individual assessment meetings.
            </p>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setWillingToMediate(true)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition border ${
                  willingToMediate === true
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Yes, willing to participate
              </button>
              <button
                type="button"
                onClick={() => setWillingToMediate(false)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition border ${
                  willingToMediate === false
                    ? isAlderton ? 'bg-slate-900 text-amber-400 border-slate-900' : 'bg-emerald-900 text-amber-300 border-emerald-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                No, seeking court certificate only
              </button>
            </div>
          </div>
        </div>

        {/* Diagnostic Outcome Results */}
        {isComplete && (
          <div className="pt-4 animate-in fade-in duration-300">
            {isEligible ? (
              <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-400 shadow-md space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircleIcon className="w-8 h-8 text-emerald-600 shrink-0" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
                      Diagnostic Assessment Result
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-emerald-950">
                      Eligible for the £500 Ministry of Justice Voucher Grant
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Based on your responses, your dispute involves children and appears to align with core MoJ criteria. When you connect with an independent FMCA-accredited mediator through {brand.brandName}, your matched mediator can apply for the £500 grant on your behalf toward eligible joint sessions.
                </p>
                <div className="p-4 rounded-xl bg-emerald-100/60 text-xs text-emerald-900 font-medium space-y-1">
                  <strong>Important Statutory Grant Rules:</strong>
                  <ul className="list-disc pl-4 space-y-0.5">
                    <li>The £500 voucher is non-means-tested (no financial background check required).</li>
                    <li>The grant applies strictly towards joint mediation sessions.</li>
                    <li>The initial individual MIAM assessment fee (£120–£160) is not covered by the voucher.</li>
                  </ul>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href="/contact/"
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition text-center"
                  >
                    Book Assessment &amp; Claim £500 Voucher
                  </Link>
                  <button
                    type="button"
                    onClick={resetDiagnostic}
                    className="w-full sm:w-auto px-4 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
                  >
                    Reset Diagnostic
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-50 to-white border-2 border-amber-300 shadow-md space-y-4">
                <div className="flex items-center gap-3">
                  <XCircleIcon className="w-8 h-8 text-amber-600 shrink-0" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block">
                      Diagnostic Assessment Result
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-amber-950">
                      Dispute Does Not Qualify for the £500 MoJ Child Voucher
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {disputeType === 'finances-only'
                    ? 'The Ministry of Justice Voucher Scheme is restricted to disputes involving arrangements for children. Purely financial and property disputes do not qualify for the £500 government contribution.'
                    : previouslyClaimed
                    ? 'The Ministry of Justice Voucher Scheme permits only one £500 grant per family dispute. Because a voucher was previously claimed, subsequent sessions must be funded privately.'
                    : 'The voucher scheme is designed to fund joint mediation sessions. If you are seeking a Form C100 or Form A court exemption certificate without mediating, standard MIAM fee tariffs apply.'}
                </p>
                <div className="p-4 rounded-xl bg-slate-100 text-xs text-slate-700 space-y-1">
                  <strong>Mediation Still Saves Thousands Compared to Court:</strong>
                  <p>
                    Even without voucher funding, private mediation resolves disputes in weeks for illustrative couple fees typically far lower than contested court litigation costs.
                  </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href="/contact/"
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition text-center"
                  >
                    Book Private MIAM Assessment
                  </Link>
                  <button
                    type="button"
                    onClick={resetDiagnostic}
                    className="w-full sm:w-auto px-4 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
                  >
                    Retake Diagnostic
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Statutory Verified Disclaimer */}
        <div className="pt-2 text-center border-t border-slate-100">
          <p className="text-[11px] text-slate-600 leading-relaxed max-w-3xl mx-auto italic">
            <strong>Data Verification &amp; Statutory Disclaimer:</strong> Data verified &amp; last updated: 14-11-2026. The Ministry of Justice Family Mediation Voucher Scheme is administered by the Family Mediation Council (FMC) and funded by the UK Government. Allocation is subject to government scheme continuation and mediator assessment during your individual MIAM.
          </p>
        </div>
      </div>
    </div>
  );
};
