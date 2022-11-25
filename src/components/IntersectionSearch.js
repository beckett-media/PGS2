import { useEffect } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Container } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import SetIntersectionDropdown from "./SetIntersectionDropdown";
export default function IntesectionSearch({ setSearch, setSetSearch }) {
  return (
    <Container>
      <Card>
        <Card.Body>
          <Row className="mb-3">
            <Col md={1}>
              <SetIntersectionDropdown
                setSearch={setSearch}
                setSetSearch={setSetSearch}></SetIntersectionDropdown>
            </Col>
            <Col md={{ span: 10 }}><h2 className="text-center">Intersection Search</h2></Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
};