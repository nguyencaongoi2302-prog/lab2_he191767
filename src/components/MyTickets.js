import { Container, Table } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

const formatPrice = (price) => `${price.toLocaleString('vi-VN')} ₫`;

function MyTickets({ movies, tickets, ticketCount }) {
  const purchased = movies.filter((movie) => tickets[movie.id]);
  const total = purchased.reduce((sum, movie) => sum + tickets[movie.id] * movie.price, 0);

  return (
    <section id="my-tickets" className="section-block tickets-section">
      <Container>
        <h2 className="section-title"><FaTicketAlt className="me-2" /> My Tickets ({ticketCount})</h2>
        {purchased.length === 0 ? (
          <p className="empty-tickets">No tickets yet. Choose a movie above to get started.</p>
        ) : (
          <div className="table-responsive">
            <Table striped hover className="ticket-table mb-0">
              <thead><tr><th>Movie</th><th>Tickets</th><th>Ticket price</th><th>Total price</th></tr></thead>
              <tbody>
                {purchased.map((movie) => (
                  <tr key={movie.id}>
                    <td>{movie.name}</td>
                    <td>{tickets[movie.id]}</td>
                    <td>{formatPrice(movie.price)}</td>
                    <td>{formatPrice(tickets[movie.id] * movie.price)}</td>
                  </tr>
                ))}
                <tr className="fw-bold"><td>Total</td><td>{ticketCount}</td><td></td><td>{formatPrice(total)}</td></tr>
              </tbody>
            </Table>
          </div>
        )}
      </Container>
    </section>
  );
}

export default MyTickets;
