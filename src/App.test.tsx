import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders microsite heading and discover link', () => {
  render(<App />);
  expect(screen.getByText(/lorem ipsum dolor/i)).toBeInTheDocument();
  expect(screen.getAllByText(/discover more/i).length).toBeGreaterThan(0);
});
