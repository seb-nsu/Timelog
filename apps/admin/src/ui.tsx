// Kleine Bausteine: Daten laden, Meldungen, Kontext.
import type { ApiClient, OrgMeResponse } from '@timelog/shared';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { L, errorText } from './texts.js';

export interface AdminContextValue {
  api: ApiClient;
  me: OrgMeResponse;
  baseUrl: string;
  now: () => number;
  /** Meldung in der Live-Region (für Screenreader und sichtbar). */
  notify: (text: string) => void;
}

export const AdminContext = createContext<AdminContextValue | undefined>(undefined);

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('AdminContext fehlt');
  return ctx;
}

export const isAdmin = (me: OrgMeResponse): boolean => me.user.role === 'admin';

export interface Loaded<T> {
  data: T | undefined;
  error: string | undefined;
  reload: () => void;
}

/** Lädt Daten beim ersten Rendern und bei Änderung von deps neu. */
export function useLoad<T>(load: () => Promise<T>, deps: readonly unknown[]): Loaded<T> {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<string>();
  const [tick, setTick] = useState(0);
  const run = useCallback(load, deps);
  useEffect(() => {
    let alive = true;
    run().then(
      (d) => {
        if (alive) {
          setData(d);
          setError(undefined);
        }
      },
      (e: unknown) => {
        if (alive) setError(errorText(e));
      },
    );
    return () => {
      alive = false;
    };
  }, [run, tick]);
  return {
    data,
    error,
    reload: () => {
      setTick((t) => t + 1);
    },
  };
}

export function ErrorText({ text }: { text: string | undefined }) {
  if (!text) return null;
  return (
    <p role="alert" className="error">
      {text}
    </p>
  );
}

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

export function Loading({ what }: { what: string }) {
  const slow = useSlow(true);
  return (
    <p role="status" className="muted">
      {L(`${what} werden geladen …`, `Loading ${what} …`)}
      {slow &&
        L(
          ' Das dauert länger als üblich. Verbindung prüfen; die Seite lädt weiter.',
          ' This is taking longer than usual. Check the connection; the page keeps loading.',
        )}
    </p>
  );
}
