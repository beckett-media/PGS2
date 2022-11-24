import { useState } from "react";
import { Nav, Navbar, Container, NavDropdown, Modal, Button } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const PGSMenu = ({ logout }) => {
    const navigate = useNavigate();

    const [logoutModal, setLogoutModal] = useState(false);


    return (
        <>
            <Navbar bg="light">
                <Container>
                    <Navbar.Brand onClick={() => navigate('/')}>PGS</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link key='import-checklist' onClick={() => navigate('/import-checklist')}>Import Checklist</Nav.Link>
                            <Nav.Link key='search-and-view' onClick={() => navigate('/search-and-view')}>Search & View</Nav.Link>
                            <Nav.Link key='market-tracking' onClick={() => navigate('/market-tracking')}>Market Tracking</Nav.Link>
                            <Nav.Link key='players-teams-testing' onClick={() => navigate('/players-teams-testing')}>Players and Teams Testing</Nav.Link>
                            <Nav.Link key='testing' onClick={() => navigate('/testing')}>Testing</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                    <Navbar.Collapse className="justify-content-end">
                        <NavDropdown title="Options" id="basic-nav-dropdown">
                            <NavDropdown.Item onClick={() => setLogoutModal(true)}>Log Out</NavDropdown.Item>
                        </NavDropdown>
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
    )
};

export default PGSMenu;