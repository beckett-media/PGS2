import { forwardRef, useState } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Button, Spinner, Form, InputGroup } from 'react-bootstrap';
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
import IntersectionSearch from './IntersectionSearch';
import GenerateMarketTrackingData from './GenerateMarketTrackingData';
import DatePicker from 'react-datepicker';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import { EBAY_COL } from '../utils/constants';
import { dateToUnix } from '../utils/helpers';
import { Queue } from '../utils/queue';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

const MarketTracking = () => {
  const oauthToken = useContext(TokenContext);

  const [marketData, setMarketData] = useState();
  const [graded, setGraded] = useState(false);
  const [startDateInput, setStartDateInput] = useState();
  const [endDateInput, setEndDateInput] = useState();
  const [minPrice, setMinPrice] = useState();
  const [maxPrice, setMaxPrice] = useState();

  // Query Terms Variable
  const [intersectionTerms, setIntersectionTerms] = useState([]);

  // True/False Query Active
  const [queryActive, setQueryActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const PACKET_SIZE = 25;
  const MAX_SERVER_SIZE = 9000;

  // Function which generates an HTML file based on the market data and downloads it.
  // HTML file is generated using the MarketDataReport component, and is styled using CSS.
  function generateHTML(data) {
    const generatedHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Market Data</title>
        <style>
        html {
          line-height: 1.15;
          -webkit-text-size-adjust: 100%;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans',
          'Droid Sans', 'Helvetica Neue', sans-serif;
          padding-left: 50px;
        }
        body {
          margin: 0;
        }
        main {
          display: block;
        }
        h1 {
          font-size: 2em;
          margin: 0.27em 0;
          font-weight: bold;
        }
        h2, h3, h4, h5, h6 {
          margin: 0.1em 0;
        }
        h3 {
          margin-top: 20px;
        }
        .modified-table {
          border-collapse: collapse;
          border-spacing: 0;
          empty-cells: show;
          border: 1px solid #cbcbcb;
          width: 800px;
          margin: 0.27em 0;
        }
        .modified-table td,
        .modified-table th {
          border-left: 1px solid #cbcbcb;/*  inner column border */
          border-width: 0 0 0 1px;
          font-size: inherit;
          margin: 0;
        }
        .modified-table thead {
          background-color: #e0e0e0;
          color: #000;
          text-align: left;
          vertical-align: bottom;
        }
        .modified-table td {
          background-color: transparent;
        }
        .modified-table-striped {
          border-collapse: collapse;
          border-spacing: 0;
          empty-cells: show;
          border: 1px solid #cbcbcb;
          width: 800px;
          margin: 0.27em 0;
        }
        .modified-table-striped tr:nth-child(2n-1) td {
          background-color: #f2f2f2;
        }
        .modified-table-striped thead {
          background-color: #e0e0e0;
          color: #000;
          text-align: left;
          vertical-align: bottom;
        }
        .modified-table-striped td,
        .modified-table-striped th {
          border-left: 1px solid #cbcbcb;/*  inner column border */
          border-width: 0 0 0 1px;
          font-size: inherit;
        }
        .modified-table-prices {
          width: 800px;
          text-align: left;
          margin: 0.27em 0;
        }
        </style>
      </head>
      <body>
        <h1>Market Data</h1>
      </body>
      ${GenerateMarketTrackingData({ data, graded })}
    `;
    const blob = new Blob([generatedHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `market_data_${intersectionTerms.map((term) => term.term.replace(' ', '_')).join('_')}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  const customDatePicker = (date, setDate, queryActive) => {
    const InputButton = forwardRef(({ value, onClick }, ref) => (
      <Button
        variant="info"
        className={`w-50 ${!queryActive ? 'text-white' : 'text-muted'}`}
        ref={ref}
        value={value}
        onClick={onClick}
        disabled={queryActive ? 1 : 0}
      >
        {value}
      </Button>
    ));
    return (
      <DatePicker
        selected={date}
        onChange={(date) => setDate(date)}
        customInput={<InputButton />}
        dateFormat="MM-dd-yyyy"
        isClearable
        clearButtonClassName="mx-5 px-5"
      />
    );
  };

  async function handleToggleQuery(e) {
    e.preventDefault();
    let currQueryActive = queryActive;
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      setQueryActive(true);
      setLoading(true);
      currQueryActive = false;
      const itemQueue = new Queue();
      const redoQueue = new Queue();
      let itemCount = 0;
      let firstResult = true;
      let initialItems = await API.intersectionSearchDriver(oauthToken, 0, intersectionTerms);
      let legacyID = +initialItems[initialItems.length - 1][16];
      itemQueue.enqueueBatch(initialItems.map((card) => card[1]));
      itemCount += initialItems.length;

      while (itemQueue.length > 0 || redoQueue.length > 0) {
        if (itemQueue.length > 0) {
          let ebayPromise = [];
          for (var i = 0; i < 10; i++) {
            let currItems = itemQueue.batchDequeue(PACKET_SIZE);
            if (currItems.length === 0) break;
            ebayPromise.push(
              API.getBatchMergedEbayLinksForItems(
                oauthToken,
                currItems,
                graded,
                startDateInput ? dateToUnix(startDateInput) : null,
                endDateInput ? dateToUnix(endDateInput) : null,
                minPrice ? parseInt(minPrice) : null,
                maxPrice ? parseInt(maxPrice) : null
              )
            );
          }

          let results = await Promise.all(ebayPromise);
          results.forEach((data) => {
            let itemIDMap = data
              .map((item) => item[EBAY_COL['itemID']])
              .reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());
            Array.from(itemIDMap.entries()).forEach(([itemID, count]) => {
              if (count > MAX_SERVER_SIZE / PACKET_SIZE) {
                redoQueue.enqueue([itemID, count]);
              }
            });
          });
          if (firstResult) {
            setMarketData(results.flat());
            setLoading(false);
            firstResult = false;
          } else {
            setMarketData((marketData) => [...marketData, ...results.flat()]);
          }
        }
        if (redoQueue.length > 0) {
          let redoPromise = [];
          for (var j = 0; j < 10; j++) {
            let currItem = redoQueue.dequeue();
            if (!currItem) break;
            redoPromise.push(
              API.getMergedEbayLinksForItem(
                oauthToken,
                currItem[0],
                currItem[1],
                graded,
                startDateInput ? dateToUnix(startDateInput) * 1000 : null,
                endDateInput ? dateToUnix(endDateInput) * 1000 : null,
                minPrice ? parseInt(minPrice) : null,
                maxPrice ? parseInt(maxPrice) : null
              )
            );
          }
          Promise.allSettled(redoPromise).then((results) => {
            setMarketData((marketData) => [...marketData, ...results.flat()]);
          });
        }
        if (itemCount % 5000 === 0) {
          let promisedItems = await API.intersectionSearchDriver(oauthToken, legacyID, intersectionTerms);
          itemQueue.enqueueBatch(promisedItems.map((card) => card[1]));
          legacyID = +promisedItems[promisedItems.length - 1][16];
          itemCount += promisedItems.length;
        }
      }
    } else {
    }
    setQueryActive(!currQueryActive);
  }

  return (
    <Col className="d-flex flex-grow-1" style={{ flexDirection: 'column' }}>
      <Row className="m-0 p-0">
        {!loading ? (
          <div>
            <div className="w-100 p-0 border rounded p-4 bg-light d-flex align-items-center">
              <h5>Market Report Parameters</h5>
              <InputGroup className="mb-3">
                {/* <Col>
                  <Form.Check
                    type="switch"
                    id="custom-switch"
                    label="Show Graded Cards Only"
                    checked={graded}
                    onChange={(e) => {
                      setGraded(e.target.checked);
                    }}
                    className="mt-4"
                    disabled={queryActive ? 1 : 0}
                  />
                </Col> */}
                <Col className={`${!queryActive ? 'text-black' : 'text-muted'}`}>
                  Start Date:
                  {customDatePicker(startDateInput, setStartDateInput, queryActive)}
                </Col>
                <Col className={`${!queryActive ? 'text-black' : 'text-muted'}`}>
                  End Date:
                  {customDatePicker(endDateInput, setEndDateInput, queryActive)}
                </Col>
                <Col>
                  <Form.Control
                    type="text"
                    placeholder="Minimum Price"
                    value={minPrice}
                    onChange={(e) => {
                      setMinPrice(e.target.value);
                    }}
                    disabled={queryActive ? 1 : 0}
                    className="w-50 mt-3"
                  />
                </Col>
                <Col>
                  <Form.Control
                    type="text"
                    placeholder="Maximum Price"
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(e.target.value);
                    }}
                    disabled={queryActive ? 1 : 0}
                    className="w-50 mt-3"
                  />
                </Col>
              </InputGroup>
            </div>
            <IntersectionSearch
              intersectionTerms={intersectionTerms}
              setIntersectionTerms={(args) => {
                setIntersectionTerms(args);
              }}
              queryActive={queryActive}
              handleQuerySubmit={handleToggleQuery}
            ></IntersectionSearch>
          </div>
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
                variant="danger"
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
            <Col sm={10} className="w-100 p-0 rounded p-4 bg-light">
              <div>
                There are currently {marketData.length} sales in the market data report.
                <br />
                <br />
              </div>
              <Button onClick={() => generateHTML(marketData)}>Generate Market Report</Button>
            </Col>
          </>
        ) : null}
      </Row>
    </Col>
  );
};

export default MarketTracking;
