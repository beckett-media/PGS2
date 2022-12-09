import React, { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import { Form, InputGroup } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import SearchableDropdown from '../components/SearchableDropdown';
import { BsSortDown, BsSortUp } from 'react-icons/bs';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import Loading from '../components/Loading';
import { LIMITED_SPORT_CATEGORIES, NUM_PARSER_RESULTS } from '../utils/constants';
import MatchSuggestion from '../components/MatchSuggestion';
import { dateToUnix } from '../utils/helpers';

const ParserValidation = ({}) => {
  const oauthToken = useContext(TokenContext);

  // input value states
  const [categoryInput, setCategoryInput] = useState(LIMITED_SPORT_CATEGORIES[1]);
  const [startDateInput, setStartDateInput] = useState();
  const [endDateInput, setEndDateInput] = useState();
  const [minPriceInput, setMinPriceInput] = useState('');
  const [maxPriceInput, setMaxPriceInput] = useState('');
  const [sortBy, setSortBy] = useState('dateSold');
  const [sortAsc, setSortAsc] = useState(false);

  // pending call states
  const [pendingRetrieval, setPendingRetrieval] = useState(false);

  // data
  const [suggestedLinks, setSuggestedLinks] = useState();

  // retrieve suggestion ebay links
  const retrieveLinks = () => {
    setPendingRetrieval(true);
    let startDate = startDateInput ? dateToUnix(startDateInput) : null;
    let endDate = endDateInput ? dateToUnix(endDateInput) + 86399 : null;
    let minPrice = minPriceInput ? parseFloat(minPriceInput) : null;
    let maxPrice = maxPriceInput ? parseFloat(maxPriceInput) : null;
    API.getUnseenEbayLinksQuery(
      oauthToken,
      NUM_PARSER_RESULTS,
      categoryInput.id.toString(),
      startDate,
      endDate,
      minPrice,
      maxPrice,
      sortBy,
      sortAsc
    )
      .then((results) => {
        let cleanData = [];
        results.forEach((result) => {
          let salePrice = result[12] ? parseFloat(result[12])?.toFixed(2) : result[12];
          let pgsPrice = result[13] ? parseFloat(result[13])?.toFixed(2) : result[13];
          let pricePercentage = salePrice && pgsPrice ? ((salePrice / pgsPrice) * 100).toFixed(0) : null;
          cleanData.push({
            ebayId: result[0],
            auctionTitleClean: result[1],
            beckettDescriptionClean: result[2],
            dateSold: new Date(result[3] * 1000).toDateString(),
            ebayUrl: result[4],
            grade: result[5] ? result[5] : 'raw',
            gradedBy: result[6] ? result[6] : 'raw',
            itemId: result[7],
            modelScore: result[8],
            setYear: result[9],
            sport: result[10],
            validated: result[11],
            salePrice: salePrice,
            pgsPrice: pgsPrice,
            pricePercentage: pricePercentage,
          });
        });
        setSuggestedLinks(cleanData);
        setPendingRetrieval(false);
      })
      .catch((error) => {
        console.error('ERROR:', error);
        alert('Suggested Links Retrieval Failed!', error);
        setSuggestedLinks(null);
        setPendingRetrieval(false);
      });
  };

  useEffect(() => {
    retrieveLinks();
  }, [categoryInput, startDateInput, endDateInput, minPriceInput, maxPriceInput, sortBy, sortAsc]);

  // Click handlers
  const handleHeaderClick = (property) => {
    if (sortBy === property) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(property);
      setSortAsc(false);
    }
  };

  // rendering logic
  const determineSortIcon = (property) => {
    if (sortBy === property) {
      if (sortAsc) {
        return <BsSortUp />;
      } else {
        return <BsSortDown />;
      }
    } else {
      return null;
    }
  };

  return (
    <div className="Pricing d-flex flex-grow-1 w-75 mx-auto" style={{ flexDirection: 'column' }}>
      <Card className="mx-auto mt-5 d-flex">
        <Card.Header>eBay Parser Validation</Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col>
              <InputGroup>
                <SearchableDropdown
                  value={categoryInput}
                  handleValueChange={(e) => {
                    setCategoryInput(e);
                  }}
                  possibleValues={LIMITED_SPORT_CATEGORIES}
                />
              </InputGroup>
            </Col>
            <Col>
              Filter Start Date:
              <DatePicker
                selected={startDateInput}
                onChange={(date) => {
                  setStartDateInput(date);
                }}
              />
            </Col>
            <Col>
              Filter End Date:
              <DatePicker
                selected={endDateInput}
                onChange={(date) => {
                  setEndDateInput(date);
                }}
              />
            </Col>
            <Col>
              Min Sale Price:
              <InputGroup className="mb-3">
                <InputGroup.Text>$</InputGroup.Text>
                <Form.Control
                  // value={minPriceInput}
                  onBlur={(e) => setMinPriceInput(e.target.value)}
                  // onChange={e => setMinPriceInput(e.target.value)}
                  type="number"
                  aria-label="max price"
                />
              </InputGroup>
            </Col>
            <Col>
              Max Sale Price:
              <InputGroup className="mb-3">
                <InputGroup.Text>$</InputGroup.Text>
                <Form.Control
                  // value={minPriceInput}
                  onBlur={(e) => setMaxPriceInput(e.target.value)}
                  // onChange={e => setMinPriceInput(e.target.value)}
                  type="number"
                  aria-label="min price"
                />
              </InputGroup>
            </Col>
          </Row>
          <Row>
            {pendingRetrieval ? (
              <Loading size="lg" />
            ) : (
              <Table striped bordered hover size="sm">
                <thead>
                  <tr>
                    <th>Matched PGS Catalog Item</th>
                    <th>Listing</th>
                    <th onClick={() => handleHeaderClick('salePrice')}>
                      Sale Price <span>{determineSortIcon('salePrice')}</span>
                    </th>
                    <th>% of PGS Price</th>
                    <th>PGS Raw High Price</th>
                    <th onClick={() => handleHeaderClick('grade')}>
                      Grade <span>{determineSortIcon('grade')}</span>
                    </th>
                    <th onClick={() => handleHeaderClick('dateSold')}>
                      Sale Date <span>{determineSortIcon('dateSold')}</span>
                    </th>
                    <th>Controls</th>
                  </tr>
                </thead>
                <tbody>
                  {suggestedLinks?.map((link, index) => {
                    return <MatchSuggestion key={'suggested-link' + index} link={link} />;
                  })}
                </tbody>
              </Table>
            )}
          </Row>
          <Row>
            <Button variant="outline-secondary" className="w-100" onClick={retrieveLinks}>
              Refresh Results
            </Button>
          </Row>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ParserValidation;
