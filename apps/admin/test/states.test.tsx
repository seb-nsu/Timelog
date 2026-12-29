// Zustände von Listen und Formularen: Ladehinweis nach 15 Sekunden.
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Loading, SLOW_AFTER_MS } from '../src/ui.js';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Ladeanzeige', () => {
  it('meldet das Laden als Status und ergänzt nach 15 Sekunden einen Hinweis', () => {
    vi.useFakeTimers();
    render(<Loading what="Mitglieder" />);
    const status = screen.getByRole('status');
    expect(status.textContent).toContain('Mitglieder werden geladen …');
    expect(status.textContent).not.toContain('länger');

    act(() => {
      vi.advanceTimersByTime(SLOW_AFTER_MS - 1);
    });
    expect(status.textContent).not.toContain('länger');

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(status.textContent).toContain('Das dauert länger als üblich.');
  });
});
