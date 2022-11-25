import { useState } from 'react';
import { Nav, Navbar, Container, NavDropdown, Modal, Button } from 'react-bootstrap';
import { Outlet, Link } from 'react-router-dom';

const PGSMenu = ({ logout }) => {
  const [logoutModal, setLogoutModal] = useState(false);

  return (
    <>
      <Navbar collapseOnSelect expand="lg" bg="light" variant="light">
        <Container fluid="md">
          <Navbar.Brand eventKey="6" as={Link} to="/">
            PGS
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link eventKey="1" as={Link} to="/import-checklist">
                Import Checklist
              </Nav.Link>
              <Nav.Link eventKey="2" as={Link} to="/search-and-view">
                Search & View
              </Nav.Link>
              <Nav.Link eventKey="3" as={Link} to="/market-tracking">
                Market Tracking
              </Nav.Link>
              <Nav.Link eventKey="4" as={Link} to="/players-teams-testing">
                Players and Teams Testing
              </Nav.Link>
              <Nav.Link eventKey="5" as={Link} to="/testing">
                Testing
              </Nav.Link>
            </Nav>
            <Nav>
              <NavDropdown title="Options" id="basic-nav-dropdown">
                <NavDropdown.Item
                  onClick={() => setLogoutModal(true)}
                  disabled={process.env.REACT_APP_PGS_BEARER_TOKEN}
                >
                  Log Out
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Modal show={logoutModal} onHide={() => setLogoutModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Log Out</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to log out?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setLogoutModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={logout}>
            Log Out
          </Button>
        </Modal.Footer>
      </Modal>
      <Outlet />
    </>
  );
};

export default PGSMenu;
