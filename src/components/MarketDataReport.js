import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Form, Dropdown, Button, InputGroup } from 'react-bootstrap';
import SetMarketSection from '../components/SetMarketSection';

export default function MarketDataReport({ data }) {
  return (
    <Col>
      <ListGroup>
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
        <SetMarketSection setData="gishfsdf" />
      </ListGroup>
      <Button className="w-100" variant="secondary">
        More
      </Button>
    </Col>
  );
}
