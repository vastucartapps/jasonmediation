'use client';

import React, { useState, useId, useRef, useEffect } from 'react';
import { ShieldCheckIcon, PhoneCallIcon, CalendarClockIcon, CheckCircleIcon } from './Icons';
import { GLOBAL_CONTACT } from '../config/global-contact';
import { trackMatomoEvent } from './MatomoTracker';

interface LeadIntakeFormProps {
  brandName: string;
  phone: string;
  formattedPhone: string;
  defaultTown?: string;
  defaultService?: string;
  townPlaceholder?: string;
  accentColorClass?: string;
  buttonBgClass?: string;
  leadSubmitUrl?: string;
  leadRecipientEmail?: string;
  headingLevel?: 'h2' | 'h3';
}

export const LeadIntakeForm: React.FC<LeadIntakeFormProps> = ({
  brandName,
  phone,
  formattedPhone,
  defaultTown = '',
  defaultService = 'miam-assessment',
  townPlaceholder = 'e.g. your town or postcode',
  buttonBgClass = 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold border border-amber-600 shadow-md',
  leadSubmitUrl,
  leadRecipientEmail,
  headingLevel = 'h2',
}) => {
  const uid = useId().replace(/:/g, '');
  const fullNameId = `lead-name-${uid}`;
  const phoneId = `lead-phone-${uid}`;
  const emailId = `lead-email-${uid}`;
  const townId = `lead-town-${uid}`;
  const serviceId = `lead-service-${uid}`;
  const preferredTimeId = `lead-time-${uid}`;
  const notesId = `lead-notes-${uid}`;
  const mountTime = useRef<number>(Date.now());
  const [mathChallenge, setMathChallenge] = useState<{ num1: number; num2: number }>({ num1: 4, num2: 3 });
  const [mathAnswer, setMathAnswer] = useState('');
  const [mathError, setMathError] = useState(false);

  useEffect(() => {
    // Generate randomized single-digit challenge on client mount
    const n1 = Math.floor(Math.random() * 8) + 2;
    const n2 = Math.floor(Math.random() * 7) + 2;
    setMathChallenge({ num1: n1, num2: n2 });
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    town: defaultTown,
    service: defaultService,
    preferredTime: 'Anytime',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Behavioral Timing Gate (Automated bots fill form in < 3s)
    const elapsedMs = Date.now() - mountTime.current;
    if (elapsedMs < 3000) {
      setSubmitted(true);
      return;
    }

    // 2. Human Verification Math Challenge
    const expectedSum = mathChallenge.num1 + mathChallenge.num2;
    if (parseInt(mathAnswer.trim(), 10) !== expectedSum) {
      setMathError(true);
      return;
    }
    setMathError(false);

    // 3. Strict Zero-URL & Domain Filter (Jason's Mandate: block URLs, customers never send them)
    const urlPattern = /(https?:\/\/|www\.|\.[a-z]{2,}\/|[a-zA-Z0-9-]+\.(com|org|net|xyz|ru|cn|top|site|info|biz|co|me|io|online|club|work|link|edu|gov))/i;
    if (urlPattern.test(formData.notes) || urlPattern.test(formData.fullName) || urlPattern.test(formData.phone)) {
      // Drop silently with fake success screen so bots do not retry
      setSubmitted(true);
      return;
    }

    // 4. Keyword Blacklist (Jason's Mandate: include words which spammers include)
    const blacklist = [
      '旺商聊', 'guest post', 'backlink', 'buy backlink', 'seo service', 'seo rank',
      'crypto', 'bitcoin', 'casino', 'marketing proposal', 'b2b leads', 'outreach',
      'priscilla', 'soukup', 'telegram', 'whatsapp group', 'viagra', 'cialis', 'adult'
    ];
    const textToCheck = `${formData.fullName} ${formData.notes} ${formData.email}`.toLowerCase();
    if (blacklist.some(word => textToCheck.includes(word.toLowerCase()))) {
      setSubmitted(true);
      return;
    }

    // 5. Telephone Sanity Check (at least 8 digits, no alphabetic characters)
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 8 || /[a-zA-Z]/.test(formData.phone)) {
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);

    const targetUrl =
      leadSubmitUrl ||
      GLOBAL_CONTACT.leadSubmitEndpoint ||
      (leadRecipientEmail
        ? `https://formsubmit.co/ajax/${leadRecipientEmail}`
        : 'https://formsubmit.co/ajax/comms@1str.co.uk');

    const ukTimeString = new Date().toLocaleString('en-GB', {
      timeZone: 'Europe/London',
      dateStyle: 'full',
      timeStyle: 'medium',
    });

    const payload = {
      'Client Full Name': formData.fullName,
      'Contact Telephone': formData.phone,
      'Email Address': formData.email,
      'Mediation Service Pathway': formData.service,
      'Town / Location Hub': formData.town || 'General Catchment',
      'Preferred Contact Window': formData.preferredTime,
      'Case Notes & Background': formData.notes || 'None provided',
      'Practice Brand Entity': brandName,
      'Submission Timestamp (UK)': ukTimeString,
      'Originating Page URL': typeof window !== 'undefined' ? window.location.href : '',
      _subject: `⚖️ Direct MIAM Booking: ${formData.fullName} (${formData.town || 'General'}) [${brandName}]`,
      _template: 'table',
      _captcha: 'false',
      _replyto: formData.email,
      _blacklist: 'http,https,www,.xyz,.ru,casino,crypto,bitcoin,旺商聊,guest post,backlink,seo,marketing proposal,leads,traffic,Soukup,Priscilla',
    };

    const flowCmdHost = (process.env.NEXT_PUBLIC_FLOWCMD_HOST ?? '').replace(/\/$/, '');
    const flowCmdDomain = typeof window !== 'undefined' ? window.location.hostname.replace(/^www\./, '') : '';
    const flowCmdMessage = [
      `Brand: ${brandName}`,
      `Service: ${formData.service}`,
      `Town / Catchment: ${formData.town || 'General Catchment'}`,
      `Preferred Window: ${formData.preferredTime}`,
      `Phone: ${formData.phone}`,
      formData.notes ? `Notes: ${formData.notes}` : null,
      typeof window !== 'undefined' ? `Page URL: ${window.location.href}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');

    try {
      // Dispatch custom events for Matomo and GA4 / GTM
      trackMatomoEvent('Leads', 'Lead Intake Form Submitted', formData.service);
      if (typeof window !== 'undefined') {
        ((window as unknown as { dataLayer: unknown[] }).dataLayer =
          (window as unknown as { dataLayer: unknown[] }).dataLayer || []).push({
          event: 'lead_form_submission',
          form_name: 'Lead Intake Assessment',
          service_requested: formData.service,
          preferred_time: formData.preferredTime,
          town_location: formData.town,
          page_location: window.location.pathname,
        });
      }

      let deliveredViaFlowCmd = false;
      if (flowCmdHost && flowCmdDomain) {
        try {
          const flowRes = await fetch(`${flowCmdHost}/api/public/leads/submit`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
            },
            body: JSON.stringify({
              domain: flowCmdDomain,
              name: formData.fullName.trim(),
              email: formData.email.trim(),
              phone: formData.phone.trim(),
              message: flowCmdMessage,
            }),
          });
          deliveredViaFlowCmd = flowRes.ok;
        } catch {
          deliveredViaFlowCmd = false;
        }
      }

      if (!deliveredViaFlowCmd) {
        await fetch(targetUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify(payload),
        });
      }

      setSubmitted(true);
    } catch (err) {
      console.warn('Network notice during lead transmission:', err);
      // Graceful fallback to guarantee positive user experience
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const HeadingTag = headingLevel;

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-5 sm:p-7 md:p-8 border-2 border-emerald-300 shadow-xl text-center">
        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-300">
          <CheckCircleIcon className="w-8 h-8 sm:w-10 sm:h-10" />
        </div>
        <HeadingTag className="text-xl sm:text-2xl font-serif font-bold text-slate-950 mb-2">
          Enquiry Received in Confidence
        </HeadingTag>
        <p className="text-slate-800 mb-6 text-xs sm:text-sm leading-relaxed max-w-md mx-auto font-medium">
          Thank you. A specialist mediator at {brandName} will review your details and contact you privately within 24 hours.
        </p>
        <div className="bg-slate-50 rounded-xl p-4 border-2 border-slate-200 mb-6 text-xs text-slate-800 font-medium">
          For urgent court application deadlines or emergency MIAM inquiries, please contact our confidential line directly:
          <div className="mt-2 text-base font-bold text-slate-950">
            <a
              href={`tel:${phone}`}
              onClick={() => typeof window !== 'undefined' && ((window as unknown as { dataLayer: unknown[] }).dataLayer = (window as unknown as { dataLayer: unknown[] }).dataLayer || []).push({ event: 'phone_call_click', phone_number: phone, placement: 'form_success_screen' })}
              className="hover:underline text-slate-950 break-words"
            >
              {formattedPhone}
            </a>
          </div>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="text-xs text-slate-800 hover:text-slate-950 underline font-semibold transition cursor-pointer"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-7 md:p-8 border border-slate-300 shadow-card-soft">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-950 border border-emerald-300 shrink-0">
          <ShieldCheckIcon className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
          100% Confidential
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          24h Response
        </span>
      </div>

      <HeadingTag className="text-xl sm:text-2xl font-serif font-bold text-slate-950 mb-2">
        Request a Confidential Consultation
      </HeadingTag>
      <p className="text-slate-800 text-xs sm:text-sm mb-6 leading-relaxed font-medium">
        Speak privately with an accredited FMCA family mediator. We explain your mediation options and never contact your former partner without your permission.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input type="hidden" name="_template" value="box" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="Originating Brand" value={brandName} />
        <input
          type="hidden"
          name="_blacklist"
          value="http,https,www,.xyz,.ru,casino,crypto,bitcoin,旺商聊,guest post,backlink,seo,marketing proposal,leads,traffic,Soukup,Priscilla"
        />

        {/* Server-Side Native Honeypot for Direct POST Bots (FormSubmit drops silently if filled) */}
        <input
          type="text"
          name="_honey"
          aria-hidden="true"
          style={{ display: 'none' }}
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor={fullNameId} className="block text-xs font-bold text-slate-900 mb-1.5">
              Your Full Name <span className="text-rose-700">*</span>
            </label>
            <input
              id={fullNameId}
              name="fullName"
              type="text"
              required
              placeholder="e.g. Sarah Jenkins"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border-2 border-slate-300 text-base sm:text-sm text-slate-950 font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
            />
          </div>

          <div>
            <label htmlFor={phoneId} className="block text-xs font-bold text-slate-900 mb-1.5">
              Contact Telephone <span className="text-rose-700">*</span>
            </label>
            <input
              id={phoneId}
              name="phone"
              type="tel"
              required
              placeholder="e.g. 07700 900123"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border-2 border-slate-300 text-base sm:text-sm text-slate-950 font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor={emailId} className="block text-xs font-bold text-slate-900 mb-1.5">
              Email Address <span className="text-rose-700">*</span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              placeholder="e.g. sarah@example.co.uk"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border-2 border-slate-300 text-base sm:text-sm text-slate-950 font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
            />
          </div>

          <div>
            <label htmlFor={townId} className="block text-xs font-bold text-slate-900 mb-1.5">
              Your Town / Postcode District
            </label>
            <input
              id={townId}
              name="town"
              type="text"
              placeholder={townPlaceholder}
              value={formData.town}
              onChange={(e) => setFormData({ ...formData, town: e.target.value })}
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border-2 border-slate-300 text-base sm:text-sm text-slate-950 font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor={serviceId} className="block text-xs font-bold text-slate-900 mb-1.5">
              Service Area Required
            </label>
            <select
              id={serviceId}
              name="service"
              aria-label="Service Area Required"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border-2 border-slate-300 text-base sm:text-sm text-slate-950 font-medium focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition bg-white"
            >
              <option value="miam-assessment">MIAM (Court Assessment)</option>
              <option value="child-arrangements">Child Arrangements Mediation</option>
              <option value="financial-mediation">Financial & Property Settlement</option>
              <option value="all-issues-mediation">All-Issues Mediation</option>
            </select>
          </div>

          <div>
            <label htmlFor={preferredTimeId} className="block text-xs font-bold text-slate-900 mb-1.5">
              Preferred Contact Window
            </label>
            <select
              id={preferredTimeId}
              name="preferredTime"
              aria-label="Preferred Contact Window"
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg border-2 border-slate-300 text-base sm:text-sm text-slate-950 font-medium focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition bg-white"
            >
              <option value="Morning (9am - 12pm)">Morning (9am - 12pm)</option>
              <option value="Afternoon (12pm - 5pm)">Afternoon (12pm - 5pm)</option>
              <option value="Evening (5pm - 7pm)">Evening (5pm - 7pm)</option>
              <option value="Anytime">Anytime Convenient</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={notesId} className="block text-xs font-bold text-slate-900 mb-1.5">
            Brief Overview (Optional & Strictly Confidential)
          </label>
          <textarea
            id={notesId}
            name="notes"
            rows={2}
            placeholder="Share any key context (e.g. urgent deadline, children’s ages, or property concerns)..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-lg border-2 border-slate-300 text-base sm:text-sm text-slate-950 font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
          />
        </div>

        {/* Dynamic Human Verification Challenge */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="flex items-center gap-2 text-slate-800 text-xs font-semibold">
            <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[11px] font-bold shrink-0">
              🔒
            </span>
            <span>
              Security Check: What is <span className="font-bold text-slate-950">{mathChallenge.num1} + {mathChallenge.num2}</span>? <span className="text-rose-700">*</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              required
              placeholder="Answer"
              value={mathAnswer}
              onChange={(e) => {
                setMathAnswer(e.target.value);
                if (mathError) setMathError(false);
              }}
              className={`w-24 px-3 py-1.5 min-h-[38px] rounded-lg border-2 text-center text-sm font-bold text-slate-950 focus:outline-none transition ${
                mathError ? 'border-rose-500 bg-rose-50' : 'border-slate-300 bg-white focus:ring-2 focus:ring-slate-900'
              }`}
            />
          </div>
        </div>
        {mathError && (
          <p className="text-xs font-semibold text-rose-700 -mt-2">
            Please enter the correct answer to complete verification.
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3.5 px-4 sm:px-6 rounded-xl font-bold text-sm tracking-wide shadow-md transition duration-200 flex items-center justify-center gap-2 cursor-pointer ${buttonBgClass} ${
            isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? (
            <span>Sending Secure Enquiry...</span>
          ) : (
            <>
              <CalendarClockIcon className="w-4 h-4 shrink-0" />
              <span>Book Confidential Assessment</span>
            </>
          )}
        </button>

        <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
            <span className="text-slate-700 font-medium">Prefer to speak directly?</span>
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-1.5 font-bold text-slate-950 hover:text-amber-700 transition whitespace-nowrap"
            >
              <PhoneCallIcon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="whitespace-nowrap">{formattedPhone}</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-slate-700 font-medium text-[11px] text-center leading-normal">
            <ShieldCheckIcon className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>GDPR verified • Strictly confidential • No partner contact without consent</span>
          </div>
        </div>
      </form>
    </div>
  );
};
