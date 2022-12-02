import { useState } from 'react';
import Nav from 'react-bootstrap/Nav';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Button, Spinner } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import IntersectionSearch from '../components/IntersectionSearch';
import MarketDataReport from '../components/MarketDataReport';
import MarketDataScatter from '../components/MarketDataScatter';
import MarketDataBar from '../components/MarketDataBar';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import { EBAY_COL } from '../utils/constants';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

const MarketTracking = () => {
  const oauthToken = useContext(TokenContext);

  const [tab, setTab] = useState('market');
  const [marketData, setMarketData] = useState();

  // Query Terms Variable
  const [intersectionTerms, setIntersectionTerms] = useState([]);

  // True/False Query Active
  const [queryActive, setQueryActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const PACKET_SIZE = 10;
  const BATCH_SIZE = PACKET_SIZE * 10;
  const MAX_SERVER_SIZE = 9000;

  async function handleToggleQuery(e) {
    e.preventDefault();
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      let promises = [];
      let redoItems = [];
      let itemIDMap = {};
      setLoading(true);
      const itemIDList = (await API.intersectionSearchDriver(oauthToken, 0, intersectionTerms)).map((card) => card[1]);
      await API.getBatchMergedEbayLinksForItems(oauthToken, itemIDList.slice(0, PACKET_SIZE)).then((data) => {
        setMarketData(data);
        setLoading(false);
        itemIDMap = data
          .map((item) => item[EBAY_COL['itemID']])
          .reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());
        Array.from(itemIDMap.entries()).forEach(([itemID, count]) => {
          if (count > MAX_SERVER_SIZE / PACKET_SIZE) {
            redoItems.push([itemID, count]);
          }
        });
      });
      for (let i = PACKET_SIZE; i < itemIDList.length; i += BATCH_SIZE) {
        promises = [];
        for (let j = i; j < i + BATCH_SIZE; j += PACKET_SIZE) {
          promises.push(API.getBatchMergedEbayLinksForItems(oauthToken, itemIDList.slice(j, j + PACKET_SIZE)));
        }
        // eslint-disable-next-line no-loop-func
        Promise.all(promises).then((results) => {
          setMarketData((prev) => [...prev, ...results.flat()]);
          results.forEach((data) => {
            itemIDMap = data
              .map((item) => item[EBAY_COL['itemID']])
              .reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());
            Array.from(itemIDMap.entries()).forEach(([itemID, count]) => {
              if (count > MAX_SERVER_SIZE / PACKET_SIZE) {
                redoItems.push([itemID, count]);
              }
            });
          });
        });
      }
      if (redoItems.length) {
        redoItems.forEach(([itemID, count]) => {
          API.getMergedEbayLinksForItem(oauthToken, itemID, count).then((data) => {
            setMarketData((prev) => [...prev, ...data]);
          });
        });
      }
    } else {
    }
    setQueryActive(!queryActive);
  }

  return (
    <Col className="d-flex flex-grow-1" style={{ flexDirection: 'column' }}>
      <Row className="m-0 p-0">
        {!loading ? (
          <IntersectionSearch
            intersectionTerms={intersectionTerms}
            setIntersectionTerms={(args) => {
              setIntersectionTerms(args);
            }}
            queryActive={queryActive}
            handleQuerySubmit={handleToggleQuery}
          ></IntersectionSearch>
        ) : (
          <Card className="w-25 mt-5 p-5 mx-auto my-auto">
            <Row>
              <Col md={3}>
                <Spinner />
              </Col>
              <Col md={9}>Running Intersection Query</Col>
            </Row>
            <Row className="mt-5">
              <Button
                variant="outline-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  setLoading(false);
                  setQueryActive(false);
                }}
              >
                Cancel
              </Button>
            </Row>
          </Card>
        )}
      </Row>
      <Row className="mx-0 mt-3 flex-grow-1">
        {queryActive && !loading ? (
          <>
            <Col sm={2} className="h-100 px-3">
              <Nav
                variant="pills"
                bg="dark"
                className="flex-column"
                activeKey={tab}
                onSelect={(selectedKey) => setTab(selectedKey)}
              >
                <Nav.Item>
                  <Nav.Link eventKey="market">Market Statistics</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="detail">Detailed Set List</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="print">Print</Nav.Link>
                </Nav.Item>
              </Nav>
            </Col>
            <Col sm={10} className="pl-5 pr-0">
              {tab === 'market' ? (
                <>
                  <Row md={6} className="h-50">
                    <div
                      className="h-100 w-100"
                      style={{ position: 'relative', display: 'inline-block', width: '100%' }}
                    >
                      <MarketDataScatter data={marketData}></MarketDataScatter>
                    </div>
                  </Row>
                </>
              ) : null}
              {tab === 'detail' ? <MarketDataReport data={marketData}></MarketDataReport> : null}
              {tab === 'print' ? <Button>Print Data</Button> : null}
            </Col>
          </>
        ) : null}
      </Row>
    </Col>
  );
};

export default MarketTracking;
