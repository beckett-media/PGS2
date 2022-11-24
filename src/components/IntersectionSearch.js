import { useEffect } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import SetIntersectionDropdown from "./SetIntersectionDropdown";
export default function IntesectionSearch({ setSearch, setSetSearch }) {
  return (
    <div>
      <Row>
        <Col md={1}>
          <SetIntersectionDropdown
            setSearch={setSearch}
            setSetSearch={setSetSearch}></SetIntersectionDropdown>
        </Col>
        <Col md={{ span: 10 }}><h2 class="text-center">Intersection Search</h2></Col>
      </Row>


    </div>
  );
};