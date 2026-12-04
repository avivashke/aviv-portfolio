import { useEffect, useRef, useState } from 'react';
import { Accessibility, RotateCcw, X } from 'lucide-react';

export interface A11yPrefs {
  fontScale: number;
  highContrast: boolean;
  grayscale: boolean;
  highlightLinks: boolean;
  readableFont: boolean;
  reducedMotion: boolean;
  largeCursor: boolean;
}

const STORAGE_KEY = 'portfolio_a11y_prefs_v1';

const DEFAULT_PREFS: A11yPrefs = {
  fontScale: 100,
  highContrast: false,
  grayscale: false,
  highlightLinks: false,
  readableFont: false,
  reducedMotion: false,
  largeCursor: false,
};

function loadPrefs(): A11yPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : { ...DEFAULT_PREFS };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function applyPrefs(p: A11yPrefs) {
  const root = document.documentElement;
  root.style.fontSize = `${Math.round((p.fontScale / 100) * 16)}px`;
  root.dataset.a11yContrast = p.highContrast ? 'high' : 'normal';
  root.dataset.a11yGrayscale = p.grayscale ? 'true' : 'false';
  root.dataset.a11yLinks = p.highlightLinks ? 'true' : 'false';
  root.dataset.a11yReadable = p.readableFont ? 'true' : 'false';
  root.dataset.a11yReducedMotion = p.reducedMotion ? 'true' : 'false';
  root.dataset.a11yCursor = p.largeCursor ? 'large' : 'normal';
}

interface AccessibilityWidgetProps {
  onOpenStatement: () => void;
  externalOpen?: boolean;
  onExternalClose?: () => void;
}

export function AccessibilityWidget({ onOpenStatement, externalOpen, onExternalClose }: AccessibilityWidgetProps) {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(() => loadPrefs());
  const fabRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = open || !!externalOpen;

  useEffect(() => {
    applyPrefs(prefs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch { /* ignore */ }
  }, [prefs]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  const close = () => {
    setOpen(false);
    onExternalClose?.();
    requestAnimationFrame(() => fabRef.current?.focus());
  };

  useEffect(() => {
    if (!isOpen) return;
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const items = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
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
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const toggle = (key: keyof Omit<A11yPrefs, 'fontScale'>) =>
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Accessibility Menu (Alt+A) · פתח תפריט נגישות"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="no-print fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:bg-slate-800"
      >
        <Accessibility className="h-4 w-4 text-sky-400" aria-hidden="true" />
        <span>Accessibility · נגישות</span>
      </button>

      {isOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="a11y-dialog-title"
          onClick={close}
        >
          <div
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0D121F]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <h2 id="a11y-dialog-title" className="text-lg font-bold text-slate-950 dark:text-white">
                  Accessibility Menu · תפריט נגישות
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">IS 5568 / WCAG 2.1 AA · Shortcut: Alt + A</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                aria-label="Close accessibility menu"
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900">
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Text Size · גודל גופן ({prefs.fontScale}%)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Decrease font size"
                  onClick={() => setPrefs((p) => ({ ...p, fontScale: Math.max(90, p.fontScale - 10) }))}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  A-
                </button>
                <button
                  type="button"
                  aria-label="Reset font size to 100%"
                  onClick={() => setPrefs((p) => ({ ...p, fontScale: 100 }))}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  100%
                </button>
                <button
                  type="button"
                  aria-label="Increase font size"
                  onClick={() => setPrefs((p) => ({ ...p, fontScale: Math.min(140, p.fontScale + 10) }))}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  A+
                </button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {([
                ['highContrast', 'High Contrast · ניגודיות גבוהה'],
                ['grayscale', 'Grayscale · גווני אפור'],
                ['highlightLinks', 'Highlight Links · הדגשת קישורים'],
                ['readableFont', 'Readable Font · גופן קריא'],
                ['reducedMotion', 'Stop Animations · עצור הנפשות'],
                ['largeCursor', 'Large Cursor · סמן מוגדל'],
              ] as const).map(([key, label]) => {
                const active = prefs[key];
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(key)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                      active
                        ? 'border-sky-500 bg-sky-500/15 text-sky-900 dark:text-sky-200'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setPrefs({ ...DEFAULT_PREFS })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Settings · איפוס
              </button>
              <button
                type="button"
                onClick={() => {
                  close();
                  onOpenStatement();
                }}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950"
              >
                Accessibility Statement · הצהרת נגישות
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
