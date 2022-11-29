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

  const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Chart.js Bar Chart',
      },
    },
  };

  const barData = {
    labels,
    datasets: [
      {
        label: 'Price Distribution',
        data: labels.map(() => Math.random() * 10),
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  };

  async function handleToggleQuery(e) {
    e.preventDefault();
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      setLoading(true);
      const BATCH_SIZE = 50;
      const itemIDList = (await API.intersectionSearchDriver(oauthToken, 0, intersectionTerms)).map((card) => card[1]);
      setMarketData(await API.getBatchEbayLinksForItems(oauthToken, itemIDList.slice(0, BATCH_SIZE)));
      setLoading(false);
      for (let i = BATCH_SIZE; i < itemIDList.length; i += BATCH_SIZE) {
        const batch = itemIDList.slice(i, i + BATCH_SIZE);
        API.getBatchEbayLinksForItems(oauthToken, batch).then((data) => {
          setMarketData((oldData) => [...oldData, ...data]);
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
