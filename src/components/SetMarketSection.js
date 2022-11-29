import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import { EBAY_COL } from '../utils/constants';

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export default function SetMarketSection({ setData }) {
  setData = setData.sort((a, b) => {
    if (parseFloat(a[EBAY_COL['salePrice']]) > parseFloat(b[EBAY_COL['salePrice']])) {
      return -1;
    } else return 1;
  });
  const hiPrice = setData[0][EBAY_COL['hiPrice']];
  const loPrice = setData[0][EBAY_COL['loPrice']];
  const setName = setData[0][EBAY_COL['setName']];
  const setYear = setData[0][EBAY_COL['setYear']];
  const itemName = setData[0][EBAY_COL['defaultDescription']];
  const totalPrice = setData.reduce((acc, curr) => {
    return acc + parseFloat(curr[EBAY_COL['salePrice']]);
  }, 0);
  const avgPrice = totalPrice / setData.length;
  return (
    <ListGroup.Item>
      <Row className="mt-3 mb-1">
        <Col>
          <h5>
            <u>
              {setYear} {setName}
            </u>
          </h5>
        </Col>
        <Col>
          <b>{itemName}</b>
        </Col>
        <Col>Hi: {formatter.format(hiPrice)}</Col>
        <Col>Lo: {formatter.format(loPrice)}</Col>
        <Col>Avg. Price: {formatter.format(avgPrice)}</Col>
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
              </tr>
            </thead>
            <tbody>
              {setData.map((sale) => (
                <tr key={sale[EBAY_COL['ebayID']]}>
                  <td>{formatter.format(sale[EBAY_COL['salePrice']])}</td>
                  <td>{((parseFloat(sale[EBAY_COL['salePrice']]) / parseFloat(hiPrice)) * 100).toFixed(2) + '%'}</td>
                  <td>{sale[EBAY_COL['auctionTitle']]}</td>
                  <td>{sale[EBAY_COL['dateSold']]}</td>
                </tr>
              ))}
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
                  {setData
                    .filter((sale) => sale[EBAY_COL['grade']] !== '')
                    .map((sale) => (
                      <div>
                        <b>{sale[EBAY_COL['grade']]}</b> - {formatter.format(sale[EBAY_COL['salePrice']])}
                      </div>
                    ))}
                </td>
              </tr>
            </tbody>
          </Table>
        </Col>
      </Row>
    </ListGroup.Item>
  );
}
