import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('shows six movies, sold-out labels and zero purchased tickets initially', () => {
  render(<App />);
  expect(screen.getAllByRole('button', { name: /buy ticket/i })).toHaveLength(6);
  expect(screen.getByRole('heading', { name: /my tickets \(0\)/i })).toBeInTheDocument();
  const soldOut = screen.getByRole('heading', { name: 'Inside Out 2' }).closest('.movie-card');
  expect(within(soldOut).getByText('OUT OF STOCK')).toBeInTheDocument();
  expect(within(soldOut).getByRole('button', { name: /buy ticket/i })).toBeDisabled();
});

test('buying a ticket updates only that movie and the purchased list', () => {
  render(<App />);
  const movie = screen.getByRole('heading', { name: 'Avengers: Endgame' }).closest('.movie-card');
  fireEvent.click(within(movie).getByRole('button', { name: /buy ticket/i }));
  fireEvent.click(within(movie).getByRole('button', { name: /buy ticket/i }));
  expect(within(movie).getByText(/available: 68 · sold: 32/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /my tickets \(2\)/i })).toBeInTheDocument();
  const row = screen.getByRole('cell', { name: 'Avengers: Endgame' }).closest('tr');
  expect(within(row).getByText('180.000 ₫')).toBeInTheDocument();
});
