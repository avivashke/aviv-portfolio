import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'accessibility' | 'privacy' | 'terms' | null;

const CONSENT_KEY = 'portfolio_privacy_consent_v1';

export function PrivacyStorageBanner({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return !!localStorage.getItem(CONSENT_KEY);
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const save = (essentialOnly: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ essential: true, essentialOnly, updatedAt: '2026-12-04' }));
    } catch { /* ignore */ }
    setDismissed(true);
  };

  return (
    <aside
      aria-label="Privacy and Local Storage Notice"
      className="no-print fixed bottom-5 right-5 z-40 max-w-md rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-700 shadow-2xl dark:border-slate-800 dark:bg-[#0D121F] dark:text-slate-300"
    >
      <p className="leading-relaxed">
        <strong className="text-slate-950 dark:text-white">Privacy &amp; Storage Transparency (Israel Amendment 13):</strong>{' '}
        This portfolio stores only your color theme and accessibility preferences in browser{' '}
        <code>localStorage</code>. No advertising trackers are used.{' '}
        <button type="button" onClick={onOpenPrivacy} className="font-semibold text-sky-700 underline dark:text-sky-400">
          Privacy Policy · מדיניות פרטיות
        </button>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => save(false)}
          className="rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950"
        >
          Acknowledge · אישור
        </button>
        <button
          type="button"
          onClick={() => save(true)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Essential Only · חיוני בלבד
        </button>
      </div>
    </aside>
  );
}

export function LegalComplianceModal({
  doc,
  onClose,
  onClearLocalData,
}: {
  doc: LegalDocType;
  onClose: () => void;
  onClearLocalData: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!doc) return;
    prevFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && panelRef.current) {
        const items = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      if (prevFocusRef.current && document.contains(prevFocusRef.current)) {
        prevFocusRef.current.focus();
      }
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const titles: Record<Exclude<LegalDocType, null>, string> = {
    accessibility: 'Accessibility Statement · הצהרת נגישות (ת״י 5568 AA)',
    privacy: 'Privacy Policy · מדיניות פרטיות (תיקון 13)',
    terms: 'Terms of Use · תנאי שימוש',
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0D121F]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3 dark:border-slate-800">
          <h2 id="legal-modal-title" className="text-xl font-bold text-slate-950 dark:text-white">
            {titles[doc]}
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {doc === 'accessibility' && (
            <>
              <p>
                This website is designed and maintained in accordance with{' '}
                <strong>Israeli Standard IS 5568 (Level AA)</strong>, <strong>WCAG 2.1 AA</strong>, and the Equal Rights
                for Persons with Disabilities Regulations (Service Accessibility Adjustments), 5773-2013.
              </p>
              <p dir="rtl" lang="he">
                <strong>הצהרת נגישות:</strong> אתר זה מותאם לתקן ישראלי ת״י 5568 ברמת AA ולתקנות הנגישות לשירות. באתר
                תפריט נגישות מובנה (קיצור <code>Alt+A</code>) המאפשר הגדלת טקסט עד 140%, ניגודיות גבוהה, גווני אפור,
                הדגשת קישורים, גופן קריא, עצירת הנפשות וסמן מוגדל, בנוסף לניווט מקלדת מלא ולכידת פוקוס בחלונות מודאליים.
              </p>
              <p>
                <strong>Accessibility Coordinator · רכז נגישות:</strong> Aviv Ashkenazi (אביב אשכנזי) ·{' '}
                <a href="mailto:avivashke95@gmail.com" className="text-sky-700 underline dark:text-sky-400">
                  avivashke95@gmail.com
                </a>{' '}
                · Response SLA: up to 5 business days. Last updated: 04.12.2026.
              </p>
            </>
          )}

          {doc === 'privacy' && (
            <>
              <p>
                In compliance with the <strong>Israeli Protection of Privacy Law, 5741-1981 (including Amendment 13, 2025)</strong>{' '}
                and Data Security Regulations 5777-2017:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Database Controller:</strong> Aviv Ashkenazi (Tel Aviv, Israel) ·{' '}
                  <a href="mailto:avivashke95@gmail.com" className="text-sky-700 underline dark:text-sky-400">
                    avivashke95@gmail.com
                  </a>
                </li>
                <li>
                  <strong>Section 11 Notice (Voluntary Submission):</strong> Browsing does not require submitting personal
                  data. Any inquiry sent voluntarily by email or phone is used strictly to respond to your inquiry and
                  never for unsolicited marketing (Communications Law §30א).
                </li>
                <li>
                  <strong>Technical Data &amp; Cross-Border Processing:</strong> Hosting and delivery run on Cloudflare
                  Workers Static Assets (standard transient HTTP edge telemetry/logs) and Google Fonts CDN. Local
                  preferences (<code>theme</code>, <code>portfolio_a11y_prefs_v1</code>) remain solely in your browser.
                </li>
                <li>
                  <strong>Rights (§§13–14):</strong> You may request inspection, correction, or deletion of inquiry records
                  via email, or wipe local browser preferences below.
                </li>
              </ul>
              <p dir="rtl" lang="he">
                <strong>תמצית בעברית (תיקון 13):</strong> האתר אינו מפעיל מערכות פרסום או מעקב התנהגותי. פניות בדוא״ל
                משמשות למענה לפניה בלבד ולא למשלוח דיוור שיווקי (סעיף 30א לחוק התקשורת).
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClearLocalData}
                  className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-500/20 dark:text-rose-300"
                >
                  Clear Local Preferences &amp; Storage · מחק העדפות מהדפדפן
                </button>
              </div>
            </>
          )}

          {doc === 'terms' && (
            <>
              <p>
                This portfolio and interactive CV are provided by Aviv Ashkenazi for informational and recruitment
                purposes. Open-source project repositories linked here are governed by their respective MIT licenses.
              </p>
              <p dir="rtl" lang="he">
                <strong>תנאי שימוש:</strong> התכנים באתר מוצגים כמות שהם (AS-IS) לצורכי מידע ותקשורת מקצועית. השימוש
                באתר כפוף לדיני מדינת ישראל בלבד, וסמכות השיפוט נתונה לבתי המשפט המוסמכים במחוז תל אביב-יפו.
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Last updated: 04.12.2026</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
