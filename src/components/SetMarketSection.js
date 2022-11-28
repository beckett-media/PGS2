import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';

export default function SetMarketSection({ setData }) {
  return (
    <ListGroup.Item>
      <Row className="mt-3 mb-1">
        <Col>
          <h5>
            <u>Set Name</u>
          </h5>
        </Col>
        <Col>
          <b>Card Name</b>
        </Col>
        <Col>Hi: $30.00</Col>
        <Col>Lo: $12.00</Col>
        <Col>Avg. Price: $17.39</Col>
      </Row>
      <Row className="p-2">
        <Col md={9}>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Price</th>
                <th>Percentile</th>
                <th>Sale Info</th>
                <th>Date</th>
                <th>Raw Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$XX</td>
                <td>50%</td>
                <td>15 Bids</td>
                <td>11/11/11</td>
                <td>$XX</td>
              </tr>
              <tr>
                <td>$XX</td>
                <td>50%</td>
                <td>15 Bids</td>
                <td>11/11/11</td>
                <td>$XX</td>
              </tr>
            </tbody>
          </Table>
        </Col>
        <Col md={3}>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Graded Values</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  8: $XX
                  <br />
                  8.5: $XX
                  <br />
                  9: $XX
                  <br />
                  9.5: $XX
                  <br />
                  10: $XX
                </td>
              </tr>
            </tbody>
          </Table>
        </Col>
      </Row>
    </ListGroup.Item>
  );
}
