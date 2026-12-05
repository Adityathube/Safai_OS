import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../App';

afterEach(cleanup);

describe('SafaiOS Driver Console', () => {
  it('shows only driver-assigned incidents and transitions through accept -> start -> evidence', () => {
    render(<App />);
    expect(screen.getByText('SafaiOS Driver Console')).toBeTruthy();
    expect(
      screen.getAllByText('Overflowing cardboard & glass containers behind Metro Exit 2')
        .length
    ).toBeGreaterThan(0);
    expect(
      screen.queryByText('Mixed plastic litter outside Primary School Gate')
    ).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Accept Assignment/i }));
    fireEvent.click(screen.getByRole('button', { name: /Start Cleanup/i }));

    fireEvent.change(screen.getByLabelText(/Completion Statement/i), {
      target: { value: 'Removed all cardboard and swept glass shards.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit Cleanup Evidence/i }));

    expect(
      screen.getByText(/Incident moved to AWAITING_CITIZEN_VERIFICATION/i)
    ).toBeTruthy();
  });
});

