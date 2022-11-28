import { useEffect, useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Nav from 'react-bootstrap/Nav';
import Tabs from 'react-bootstrap/Tabs';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Fade from 'react-bootstrap/Fade';
import Collapse from 'react-bootstrap/Collapse';
import { Form, Dropdown, Button, InputGroup } from 'react-bootstrap';
import ListGroup from 'react-bootstrap/ListGroup';
import { Bar } from 'react-chartjs-2';
import { Scatter } from 'react-chartjs-2';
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
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

const MarketTracking = () => {
  const oauthToken = useContext(TokenContext);

  const [tab, setTab] = useState('market');

  // Query Terms Variable
  const [intersectionTerms, setIntersectionTerms] = useState([]);

  // True/False Query Active
  const [queryActive, setQueryActive] = useState(false);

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

  const scatterOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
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

  const scatterData = {
    datasets: [
      {
        label: 'A dataset',
        data: Array.from({ length: 100 }, () => ({
          x: Math.random() * 10,
          y: Math.random() * 10,
        })),
        backgroundColor: 'rgba(255, 99, 132, 1)',
      },
    ],
  };

  async function handleToggleQuery(e) {
    e.preventDefault();
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      API.intersectionSearchDriver(oauthToken, intersectionTerms).then((res) => {
        alert('Report Data Ready');
      });
    } else {
    }
    setQueryActive(!queryActive);
  }

  return (
    <>
      <Row className="SearchAndView">
        <IntersectionSearch
          intersectionTerms={intersectionTerms}
          setIntersectionTerms={(args) => {
            setIntersectionTerms(args);
          }}
          queryActive={queryActive}
          handleToggleQuery={handleToggleQuery}
        ></IntersectionSearch>
      </Row>
      <Row className="mx-4 mt-3 flex-grow-1">
        {queryActive ? (
          <>
            <Col sm={3} className="h-100 px-0">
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
            <Col sm={9} className="pl-5 pr-0">
              {tab === 'market' ? (
                <>
                  <Row md={6} className="h-50">
                    <div
                      className="h-100 w-100"
                      style={{ position: 'relative', display: 'inline-block', width: '100%' }}
                    >
                      <Scatter options={scatterOptions} data={scatterData} />
                    </div>
                  </Row>
                  <Row md={6} className="h-50">
                    <div
                      className="h-100 w-100"
                      style={{ position: 'relative', display: 'inline-block', width: '100%' }}
                    >
                      <Bar options={barOptions} data={barData} />
                    </div>
                  </Row>
                </>
              ) : null}
              {tab === 'detail' ? <MarketDataReport /> : null}
              {tab === 'print' ? <Button>Print Data</Button> : null}
            </Col>
          </>
        ) : null}
      </Row>
    </>
  );
};

export default MarketTracking;
