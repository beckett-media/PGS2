import { ButtonGroup, Button } from "react-bootstrap";
import { Outlet, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Layout = () => {
    const navigate = useNavigate();

    return (
        <>
            <ButtonGroup>
                <Button variant="secondary" onClick={() => navigate('/')}>Home</Button>
                <Button variant="secondary" onClick={() => navigate('/import-checklist')}>Import Checklist</Button>
                <Button variant="secondary" onClick={() => navigate('/search-and-view')}>Search and View</Button>
                <Button variant="secondary" onClick={() => navigate('/market-tracking')}>Market Tracking</Button>
                <Button variant="secondary" onClick={() => navigate('/players-teams-testing')}>Players and Teams Testing</Button>
                <Button variant="secondary" onClick={() => navigate('/testing')}>Testing</Button>
            </ButtonGroup>
            <Outlet />
        </>
    )
};

export default Layout;