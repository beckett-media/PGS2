import { Nav, NavItem, NavLink} from "react-bootstrap";
import { Outlet, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Layout = () => {
    const navigate = useNavigate();


    return (
        <>
                <Nav fill variant="pills" defaultActiveKey='/' bg="dark">
                    <Nav.Item>
                        <Nav.Link href="/" onClick={() => navigate('/')}>Home</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link href="/import-checklist" onClick={() => navigate('/import-checklist')} eventKey="import">Import Checklist</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link href="/search-and-view" onClick={() => navigate('/search-and-view')}>Search & View</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link href="/market-tracking" onClick={() => navigate('/market-tracking')}>Market Tracking</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link href="/players-teams-testing" onClick={() => navigate('/players-teams-testing')}>Players and Teams Testing</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link href="/testing" onClick={() => navigate('/testing')}>Testing</Nav.Link>
                    </Nav.Item>
                </Nav>
            <Outlet />
        </>
    )
};


export default Layout;