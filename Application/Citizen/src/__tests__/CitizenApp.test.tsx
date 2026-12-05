import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../App';

afterEach(cleanup);

describe('SafaiOS Citizen Platform', () => {
  it('renders citizen reports and approves cleanup into CLOSED + Safai Coins credit', () => {
    render(<App />);
    expect(screen.getByText('SafaiOS Citizen')).toBeTruthy();
    expect(
      screen.getAllByText('Plastic bottles & wrappers piled near Dadar Market Gate').length
    ).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /Approve Cleanup/i }));
    expect(screen.getByText(/Idempotent Safai Coins entry recorded/i)).toBeTruthy();
    expect(screen.getByText(/Safai Coins \(100\)/i)).toBeTruthy();
  });

  it('allows creating and submitting a new waste report', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Report Waste/i })[0]);
    fireEvent.change(screen.getByLabelText(/Incident Title/i), {
      target: { value: 'Overflowing bin near Station Road' },
    });
    fireEvent.change(screen.getByLabelText(/Description/i), {
      target: { value: 'Plastic bags blocking sidewalk' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Submit Incident Report/i }));

    expect(
      screen.getAllByText('Overflowing bin near Station Road').length
    ).toBeGreaterThan(0);
  });
});

