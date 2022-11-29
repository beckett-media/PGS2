import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Form, Dropdown, Button, InputGroup } from 'react-bootstrap';
import SetMarketSection from '../components/SetMarketSection';
import { EBAY_COL } from '../utils/constants';

function GroupData(data) {
  const groupedData = Array.from(new Set(data)).reduce((acc, curr) => {
    if (acc[curr[EBAY_COL['itemID']]]) {
      acc[curr[EBAY_COL['itemID']]].push(curr);
    } else {
      acc[curr[EBAY_COL['itemID']]] = [curr];
    }
    return acc;
  }, {});
  return Object.values(groupedData).sort((a, b) => {
    if (
      a[0][EBAY_COL['setYear']] < b[0][EBAY_COL['setYear']] ||
      (a[0][EBAY_COL['setYear']] === b[0][EBAY_COL['setYear']] && a[0][EBAY_COL['setName']] < b[0][EBAY_COL['setName']])
    ) {
      return -1;
    } else return 1;
  });
}

export default function MarketDataReport({ data }) {
  const groupedData = GroupData(data);
  return (
    <Col>
      <ListGroup>
        {groupedData.map((set) => (
          <SetMarketSection key={set[0][EBAY_COL['itemID']]} setData={set} />
        ))}
      </ListGroup>
      <Button className="w-100" variant="secondary">
        More
      </Button>
    </Col>
  );
}
