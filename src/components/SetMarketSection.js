import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import { EBAY_COL } from '../utils/constants';

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const removeNaNsAndFormat = (number) => {
  if (Number.isNaN(number)) {
    return '-';
  } else {
    return formatter.format(number);
  }
};

function timeConverter(UNIX_timestamp) {
  var a = new Date(UNIX_timestamp * 1);
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var year = a.getFullYear();
  var month = months[a.getMonth()];
  var date = a.getDate();
  var time = `${month} ${date}, ${year}`;
  return time;
}

export default function SetMarketSection({ setData, resultsCap = 100 }) {
  setData = setData.sort((a, b) => {
    let bidA = a[EBAY_COL['bidCount']] ? a[EBAY_COL['bidCount']] : 0;
    let bidB = b[EBAY_COL['bidCount']] ? b[EBAY_COL['bidCount']] : 0;
    return bidB - bidA;
  });
  const hiPrice = setData[0][EBAY_COL['hiPrice']];
  const loPrice = setData[0][EBAY_COL['loPrice']];
  const setName = setData[0][EBAY_COL['setName']];
  const setYear = setData[0][EBAY_COL['setYear']];
  const itemName = setData[0][EBAY_COL['defaultDescription']];
  const cardNum = setData[0][EBAY_COL['cardNumber']];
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
          <b>
            #{cardNum} {itemName}
          </b>
        </Col>
        <Col>Hi: {removeNaNsAndFormat(hiPrice)}</Col>
        <Col>Lo: {removeNaNsAndFormat(loPrice)}</Col>
        <Col>Avg. Price: {removeNaNsAndFormat(avgPrice)}</Col>
      </Row>
      <Row className="p-2">
        <Col md={9}>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Sale Source</th>
                <th>Price</th>
                <th>Shipped Price</th>
                <th>Percentile</th>
                <th>Bid Count</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {setData.map((sale) => (
                <tr key={sale[EBAY_COL['ebayID']]}>
                  <td> eBay </td>
                  <td>{removeNaNsAndFormat(sale[EBAY_COL['salePrice']])}</td>
                  <td>{removeNaNsAndFormat(sale[EBAY_COL['shipPrice']])}</td>
                  <td>{((parseFloat(sale[EBAY_COL['salePrice']]) / parseFloat(hiPrice)) * 100).toFixed(2) + '%'}</td>
                  <td>{sale[EBAY_COL['bidCount']]}</td>
                  <td>{timeConverter(sale[EBAY_COL['dateSold']])}</td>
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
                    .sort((a, b) => {
                      return b[EBAY_COL['grade']] - a[EBAY_COL['grade']];
                    })
                    .slice(0, resultsCap)
                    .map((sale) => (
                      <div>
                        <b>{sale[EBAY_COL['grade']]}</b> - {removeNaNsAndFormat(sale[EBAY_COL['salePrice']])}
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
