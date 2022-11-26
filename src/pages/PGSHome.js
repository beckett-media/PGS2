import { Outlet, Link } from "react-router-dom";
import Card from 'react-bootstrap/Card';

const Layout = () => {
  return (
    <div className="w-75 mx-auto">
      <h3 className="text-center">Welcome to Price Guide Software 2.0.</h3>
      <Card className="w-50 mx-auto mt-5">
        <Card.Header>
          Getting Started
        </Card.Header>
        <Card.Body>
          <ol>Import a Set</ol>
          <ol>Price Cards</ol>
          <ol>Validate Marketplace Data</ol>
          <ol>Generate Market Reports</ol>
        </Card.Body>
      </Card>
    </div>
  )
};

export default Layout;