import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders crew commerce heading', () => {
  render(<App />);
  const linkElement = screen.getByText(/Crew Commerce/i);
  expect(linkElement).toBeInTheDocument();
});