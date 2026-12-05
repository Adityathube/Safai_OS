import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../App';

afterEach(cleanup);

describe('SafaiOS Admin Control Center', () => {
  it('enforces VIEWER read-only restrictions and allows ADMIN assignment and rejection', () => {
    render(<App />);
    expect(screen.getByText('SafaiOS Admin')).toBeTruthy();

    // Switch to VIEWER: mutation buttons must be disabled
    fireEvent.change(screen.getByLabelText(/Demo Role Scope/i), {
      target: { value: 'VIEWER' },
    });
    const assignBtn = screen.getByRole('button', { name: /Assign Driver/i });
    expect((assignBtn as HTMLButtonElement).disabled).toBe(true);

    // Switch back to ADMIN: assign driver
    fireEvent.change(screen.getByLabelText(/Demo Role Scope/i), {
      target: { value: 'ADMIN' },
    });
    // Assign driver on selected inc-103
    fireEvent.click(screen.getByRole('button', { name: /Assign Driver/i }));
    expect(screen.getByText(/Assigned Unit MH-01 to inc-103/i)).toBeTruthy();

    // Select inc-101 (AWAITING_CITIZEN_VERIFICATION) to test evidence rejection
    fireEvent.click(
      screen.getByRole('button', {
        name: /Plastic bottles & wrappers piled near Dadar Market Gate/i,
      })
    );
    fireEvent.change(screen.getByLabelText(/Rejection Reason/i), {
      target: { value: 'After-photo is blurry and misses drain grate.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Reject Evidence/i }));
    expect(screen.getByText(/Status moved to RESOLUTION_REQUIRED/i)).toBeTruthy();
  });
});

