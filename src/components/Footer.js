import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer id="coming-soon" className="site-footer">
      <Container>
        <div className="footer-grid">
          <div>
            <h2 className="footer-title">CINEMA TICKET</h2>
            <p>More movies coming soon.</p>
          </div>
          <div>
            <h3 className="footer-heading">Student information</h3>
            <p>Student Name: [Your Name]<br />Student ID: [Your ID]<br />Class Name: [Your Class]</p>
          </div>
          <div>
            <h3 className="footer-heading">Contact</h3>
            <p>Email: [Your Email]<br />Contact: [Your Contact]</p>
          </div>
        </div>
        <div className="footer-bottom">© 2026 CINEMA TICKET. All rights reserved.</div>
      </Container>
    </footer>
  );
}

export default Footer;
