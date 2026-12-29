// Lade- und Fehlerzustand für Bereiche, die Daten vom Server holen. Nach 15 Sekunden ergänzt die
// Ladeanzeige einen Hinweis; der Fehler bietet „Erneut versuchen“, Eingaben bleiben erhalten.
import { useEffect, useState } from 'react';
import { useT } from './context.js';

/** Nach dieser Zeit zeigt die Ladeanzeige einen Hinweis, dass es länger dauert. */
export const SLOW_AFTER_MS = 15_000;

/** true, sobald `active` länger als `ms` ununterbrochen gilt. */
export function useSlow(active: boolean, ms = SLOW_AFTER_MS): boolean {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    setSlow(false);
    if (!active) return;
    const timer = setTimeout(() => {
      setSlow(true);
    }, ms);
    return () => {
      clearTimeout(timer);
    };
  }, [active, ms]);
  return slow;
}

export function Loading() {
  const { t } = useT();
  const slow = useSlow(true);
  return (
    <p role="status" className="muted">
      {t('load.loading')}
      {slow && ` ${t('load.slow')}`}
    </p>
  );
}

export function LoadError({ onRetry }: { onRetry: () => void }) {
  const { t } = useT();
  return (
    <div className="stack">
      <p role="alert" className="error">
        {t('error.load')}
      </p>
      <button type="button" onClick={onRetry}>
        {t('action.retry')}
      </button>
    </div>
  );
}

/** 403 und 404 heißen „Funktion aus“ oder „nicht vorhanden“: dann bleibt der Bereich weg. */
export const isUnavailable = (status: number | undefined): boolean =>
  status === 403 || status === 404;
