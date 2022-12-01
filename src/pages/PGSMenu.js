import { useState } from 'react';
import { Nav, Navbar, Container, NavDropdown, Modal, Button } from 'react-bootstrap';
import { Outlet, Link, useLocation } from 'react-router-dom';
import styles from './PGSMenu.module.scss';

const PGSMenu = ({ logout }) => {
  const currentEndpoint = useLocation().pathname;
  const [logoutModal, setLogoutModal] = useState(false);

  return (
    <>
      <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark" className="px-3">
        <Navbar.Brand key="home" as={Link} to="/">
          <img src="/images/beckett-pgs2-logo-white.png" width="40" height="40" alt="PGS" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" activeKey={currentEndpoint}>
            <Nav.Link key="import-checklist" eventKey="/import-checklist" as={Link} to="/import-checklist">
              Import Checklist
            </Nav.Link>
            <Nav.Link key="search-and-view" eventKey="/pricing" as={Link} to="/pricing">
              Pricing
            </Nav.Link>
            <Nav.Link key="market-tracking" eventKey="/market-tracking" as={Link} to="/market-tracking">
              Market Tracking
            </Nav.Link>
            <Nav.Link key="parser-validation" eventKey="/parser-validation" as={Link} to="/parser-validation">
              eBay Parser Validation
            </Nav.Link>
            <Nav.Link
              key="players-teams-testing"
              eventKey="/players-teams-testing"
              as={Link}
              to="/players-teams-testing"
            >
              Players and Teams Testing
            </Nav.Link>
            <Nav.Link key="testing" eventKey="/testing" as={Link} to="/testing">
              Testing
            </Nav.Link>
          </Nav>
          <Nav>
            <NavDropdown title="Options" id="basic-nav-dropdown">
              <NavDropdown.Item onClick={() => setLogoutModal(true)} disabled={process.env.REACT_APP_PGS_BEARER_TOKEN}>
                Log Out
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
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
          <Button variant="primary" onClick={logout} className={styles.logOutBtn}>
            Log Out
          </Button>
        </Modal.Footer>
      </Modal>
      <Outlet />
    </>
  );
};

export default PGSMenu;
