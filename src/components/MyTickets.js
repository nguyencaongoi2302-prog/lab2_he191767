import { Container, Table } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

function MyTickets({ purchasedTickets, totalTickets }) {
  const totalAmount = purchasedTickets.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <section id="my-tickets" className="py-5 bg-light">
      <Container>
        <h2 className="mb-4 fw-bold">
          <FaTicketAlt className="me-2" />
          My Tickets ({totalTickets})
        </h2>
        {purchasedTickets.length === 0 ? (
          <p className="text-muted">No tickets purchased yet.</p>
        ) : (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Movie Name</th>
                <th>Number of Tickets</th>
                <th>Ticket Price</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              {purchasedTickets.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.price.toLocaleString('vi-VN')} VND</td>
                  <td>{(item.quantity * item.price).toLocaleString('vi-VN')} VND</td>
                </tr>
              ))}
              <tr className="fw-bold">
                <td>Total</td>
                <td>{totalTickets}</td>
                <td></td>
                <td>{totalAmount.toLocaleString('vi-VN')} VND</td>
              </tr>
            </tbody>
          </Table>
        )}
      </Container>
    </section>
  );
}

export default MyTickets;
