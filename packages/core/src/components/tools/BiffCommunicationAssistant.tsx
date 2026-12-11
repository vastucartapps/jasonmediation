'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { BrandConfig } from '../../types';
import { ShieldCheckIcon, CheckCircleIcon, PhoneCallIcon } from '../Icons';

interface BiffCommunicationAssistantProps {
  brand: BrandConfig;
  brandVariant?: 'alderton' | 'cavendish';
}

interface PresetScenario {
  id: string;
  label: string;
  draft: string;
  topic: string;
  specificRequest: string;
  deadline: string;
}

const PRESETS: PresetScenario[] = [
  {
    id: 'late-handover',
    label: 'Late Sunday Drop-Off',
    draft: 'You are ALWAYS late bringing them back on Sundays! You completely disrespect my time and ruin Monday mornings for school. Stop being so selfish or I will stop agreeing to extra weekends!',
    topic: 'Sunday evening handover timings',
    specificRequest: 'Please confirm we can revert to the agreed 6:00pm Sunday return time (or send a quick text by 5:00pm if traffic causes a delay).',
    deadline: 'before this Sunday at 12:00pm',
  },
  {
    id: 'holiday-passports',
    label: 'Holiday Dates & Passports',
    draft: 'Why are you refusing to give me the passports?! It is pathetic and controlling. I already booked the flights so you cannot stop me taking the kids away in August!',
    topic: 'August summer holiday dates and passport handover',
    specificRequest: 'I am proposing 10 to 17 August for a family trip. Please let me know if those dates fit with your summer plans so we can arrange passport collection.',
    deadline: 'by Friday at 5:00pm',
  },
  {
    id: 'school-uniform',
    label: 'School Uniform & Shoes Cost',
    draft: 'I am sick of paying for every single pair of school shoes while you spend money on yourself. Pay your half immediately or stop pretending you contribute!',
    topic: 'Autumn term school uniform and PE kit receipt',
    specificRequest: 'School shoes and PE kit came to £68 total (receipt attached). Could you let me know if you are happy to transfer half (£34) or cover the winter coats instead?',
    deadline: 'by the end of next week',
  },
];

const FLAME_TRIGGERS = [
  'always', 'never', 'selfish', 'pathetic', 'controlling', 'liar', 'lying', 'ruin',
  'sick of', 'hate', 'fault', 'blame', 'court', 'solicitor', 'idiot', 'useless',
];

export const BiffCommunicationAssistant: React.FC<BiffCommunicationAssistantProps> = ({
  brand,
  brandVariant = 'alderton',
}) => {
  const isAlderton = brandVariant === 'alderton';

  const [draftText, setDraftText] = useState<string>(PRESETS[0].draft);
  const [topic, setTopic] = useState<string>(PRESETS[0].topic);
  const [specificRequest, setSpecificRequest] = useState<string>(PRESETS[0].specificRequest);
  const [deadline, setDeadline] = useState<string>(PRESETS[0].deadline);
  const [copied, setCopied] = useState<boolean>(false);

  const loadPreset = (preset: PresetScenario) => {
    setDraftText(preset.draft);
    setTopic(preset.topic);
    setSpecificRequest(preset.specificRequest);
    setDeadline(preset.deadline);
  };

  const detectedTriggers = useMemo(() => {
    const lower = draftText.toLowerCase();
    return FLAME_TRIGGERS.filter((t) => lower.includes(t));
  }, [draftText]);

  const biffOutput = useMemo(() => {
    const cleanTopic = topic.trim() || 'our parenting arrangements';
    const cleanReq = specificRequest.trim() || 'Please share your preferred practical option so we can confirm arrangements for the children.';
    const cleanDeadline = deadline.trim() || 'by Friday at 5:00pm';

    return [
      `Hi, thanks for keeping in touch regarding ${cleanTopic}.`,
      ``,
      `${cleanReq}`,
      ``,
      `Please let me know what works best on your side ${cleanDeadline}. Have a good week.`,
    ].join('\n');
  }, [topic, specificRequest, deadline]);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(biffOutput).then(() => {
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
            BIFF De-Escalation Model
          </span>
          <span className="text-xs text-slate-300 font-medium">
            100% Local Processing (Zero Storage)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white mb-2">
          Co-Parenting Communication Assistant (BIFF)
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          Reframe tense co-parenting texts or emails into Brief, Informative, Friendly, and Firm (BIFF) messages that keep children out of adult conflict.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <ShieldCheckIcon className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Strict Privacy &amp; Safeguarding Notice:</strong> Nothing typed into this assistant leaves your browser. If you are experiencing domestic abuse, coercive control, or urgent safety risks, call <strong>999</strong> or the National Domestic Abuse Helpline on <strong>0808 2000 247</strong>.
          </p>
        </div>

        {/* Presets */}
        <div className="space-y-2">
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            Try an Example Dispute Scenario
          </span>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => loadPreset(p)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 transition"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 1: High-emotion draft */}
        <div className="space-y-2">
          <label htmlFor="biff-draft" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            1. Original Draft or Received Message (Optional)
          </label>
          <textarea
            id="biff-draft"
            rows={3}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900"
          />
          {detectedTriggers.length > 0 && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
              <strong>Conflict Triggers Detected ({detectedTriggers.length}):</strong>{' '}
              Words like <em>{detectedTriggers.slice(0, 4).join(', ')}</em> often escalate defensive replies and can look unhelpful if messages are later reviewed by a mediator or court.
            </div>
          )}
        </div>

        {/* Step 2: Structured BIFF Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="biff-topic" className="block text-xs font-bold text-slate-700 mb-1">
              2. Core Subject (Informative)
            </label>
            <input
              id="biff-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="biff-deadline" className="block text-xs font-bold text-slate-700 mb-1">
              3. Clear Response Window (Firm)
            </label>
            <input
              id="biff-deadline"
              type="text"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900"
            />
          </div>
        </div>

        <div>
          <label htmlFor="biff-request" className="block text-xs font-bold text-slate-700 mb-1">
            4. Single Practical Proposal / Question (Brief &amp; Solution-Focused)
          </label>
          <textarea
            id="biff-request"
            rows={2}
            value={specificRequest}
            onChange={(e) => setSpecificRequest(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900"
          />
        </div>

        {/* Generated BIFF Message */}
        <div className="p-6 rounded-2xl bg-emerald-50/70 border-2 border-emerald-300 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
              Recommended BIFF Response (Brief, Informative, Friendly, Firm)
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-1.5 rounded-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs transition"
            >
              {copied ? 'Copied' : 'Copy Message'}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm text-slate-900 bg-white p-4 rounded-xl border border-emerald-200 leading-relaxed">
            {biffOutput}
          </pre>
        </div>

        {/* CTA Banner */}
        <div className={`p-6 rounded-2xl text-center space-y-3 ${isAlderton ? 'bg-slate-900 text-white' : 'bg-emerald-950 text-white'}`}>
          <div className="text-xs uppercase font-bold tracking-widest text-amber-400">
            Need Help Agreeing Ground Rules?
          </div>
          <p className="text-xs text-slate-300 max-w-xl mx-auto">
            Shuttle mediation lets parents resolve communication boundaries, handover rules, and Parenting Plans with an independent FMCA-accredited mediator without direct confrontation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Link
              href="/contact/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition"
            >
              Book Confidential MIAM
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
