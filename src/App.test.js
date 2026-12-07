import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('shows six movies, out of stock badge, and initial zero tickets', () => {
  render(<App />);
  expect(screen.getAllByRole('button', { name: /buy ticket/i })).toHaveLength(6);
  expect(screen.getByRole('heading', { name: /my tickets \(0\)/i })).toBeInTheDocument();
  const soldOutCard = screen.getByText('Inside Out 2').closest('.card');
  expect(within(soldOutCard).getByText('OUT OF STOCK')).toBeInTheDocument();
  expect(within(soldOutCard).getByText('OUT OF STOCK')).toHaveClass('bg-danger');
  expect(within(soldOutCard).getByRole('button', { name: /buy ticket/i })).toBeDisabled();
});

test('buying tickets updates movie stock, navbar count, and my tickets table', () => {
  render(<App />);
  const avengersCard = screen.getByText('Avengers: Endgame').closest('.card');
  const buyButton = within(avengersCard).getByRole('button', { name: /buy ticket/i });

  fireEvent.click(buyButton);
  fireEvent.click(buyButton);

  expect(within(avengersCard).getByText(/available:/i).parentElement).toHaveTextContent('Available: 68');
  expect(within(avengersCard).getByText(/sold:/i).parentElement).toHaveTextContent('Sold: 32');
  expect(screen.getByRole('heading', { name: /my tickets \(2\)/i })).toBeInTheDocument();
  const row = screen.getByRole('cell', { name: 'Avengers: Endgame' }).closest('tr');
  expect(within(row).getByText('180.000 VND')).toBeInTheDocument();
});
