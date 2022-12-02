import React, { useEffect, useState } from 'react';
import { Button, ButtonGroup, ListGroup } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import Modal from 'react-bootstrap/Modal';
import { Form, Dropdown, InputGroup } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import SearchableDropdown from '../components/SearchableDropdown';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import Loading from '../components/Loading';
import { CATEGORIES, VALIDATION_STATUSES } from '../utils/constants';

// utility TODO: make global
const dateToUnix = (date) => {
  return Math.floor(date.getTime() / 1000);
};

const ParserValidation = ({}) => {
  const oauthToken = useContext(TokenContext);

  // input value states
  const [categoryInput, setCategoryInput] = useState(CATEGORIES[1]);
  const [startDateInput, setStartDateInput] = useState();
  const [endDateInput, setEndDateInput] = useState();
  const [alternateSelected, setAlternateSelected] = useState();

  // pending call states
  const [pendingRetrieval, setPendingRetrieval] = useState(false);
  const [pendingSubmissions, setPendingSubmissions] = useState({});
  const [pendingAlternates, setPendingAlternates] = useState(false);

  // data
  const [suggestedLinks, setSuggestedLinks] = useState();
  const [linkEdited, setLinkEdited] = useState();
  const [alternateLinks, setAlternateLinks] = useState();

  // modal state
  const [show, setShow] = useState(false);

  // modal functions
  const handleClose = () => {
    setAlternateSelected(null);
    setShow(false);
  };
  const handleShow = () => setShow(true);

  // update pending submissions state
  const updatePendingSubmissions = (ebayId, submissionType, value) => {
    let tempObj = JSON.parse(JSON.stringify(pendingSubmissions));
    console.log(tempObj);
    tempObj[ebayId][submissionType] = value;
    setPendingSubmissions(tempObj);
  };

  // retrieve suggestion ebay links
  const retrieveLinks = () => {
    setPendingRetrieval(true);
    let startDate = startDateInput ? dateToUnix(startDateInput) : null;
    let endDate = endDateInput ? dateToUnix(endDateInput) + 86399 : null;
    console.log('query:', categoryInput, startDate, endDate);
    API.getUnseenEbayLinksQuery(oauthToken, categoryInput.id.toString(), startDate, endDate)
      .then((results) => {
        console.log('Return Value:', results);
        let cleanData = [];
        let pendingStatuses = {};
        results.forEach((result) => {
          cleanData.push({
            ebayId: result[0],
            auctionTitleClean: result[1],
            beckettDescriptionClean: result[2],
            dateSold: new Date(result[3] * 1000).toDateString(),
            ebayUrl: result[4],
            grade: result[5],
            gradedBy: result[6],
            itemId: result[7],
            modelScore: result[8],
            setYear: result[9],
            sport: result[10],
            validated: result[11],
            salePrice: result[12],
          });
          pendingStatuses[result[0]] = {
            approval: false,
            rejection: false,
            change: false,
          };
        });
        setSuggestedLinks(cleanData);
        setPendingSubmissions(pendingStatuses);
        setPendingRetrieval(false);
      })
      .catch((error) => {
        console.error('ERROR:', error);
        setSuggestedLinks(null);
        setPendingSubmissions({});
        setPendingRetrieval(false);
      });
  };

  useEffect(() => {
    retrieveLinks();
  }, [categoryInput, startDateInput, endDateInput]);

  const handleEditClick = (suggestedLink) => {
    setPendingAlternates(true);
    setLinkEdited(suggestedLink);
    handleShow();
    API.getAlternateEbayLinks(oauthToken, suggestedLink.ebayId)
      .then((results) => {
        console.log(results);
        let cleanData = [];
        results.forEach((result) => {
          cleanData.push({
            beckettDescriptionClean: result[0],
            suggestedMatchId: result[1],
          });
        });
        setAlternateLinks(cleanData);
        setPendingAlternates(false);
      })
      .catch((error) => {
        console.log('ERRROR', error);
        alert('Call Failed! ' + error);
        setPendingAlternates(false);
      });
  };

  // handle submissions
  const handleStatusChange = (ebayId, status, submissionType, linkStateObj = null) => {
    updatePendingSubmissions(ebayId, submissionType, true);
    console.log('Approval submission:', ebayId);
    API.changeEbayLinkValidationStatus(oauthToken, ebayId, status)
      .then((returnVal) => {
        console.log(returnVal);
        let tempList = [...suggestedLinks];
        console.log('tempList', tempList);
        const index = tempList.indexOf(linkStateObj);
        if (index > -1) {
          tempList.splice(index, 1);
        }
        setSuggestedLinks(tempList);
        updatePendingSubmissions(ebayId, submissionType, false);
      })
      .catch((error) => {
        console.error('ERROR:', error);
        updatePendingSubmissions(ebayId, submissionType, false);
      });
  };

  return (
    <div className="Pricing d-flex flex-grow-1 w-75 mx-auto" style={{ flexDirection: 'column' }}>
      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit eBay Parser Match</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h5>{linkEdited?.auctionTitleClean}</h5>
          <Form.Label>Select match:</Form.Label>
          {/* <Form.Control /> */}
          <ListGroup variant="flush">
            {pendingAlternates ? (
              <Loading size="lg" />
            ) : (
              alternateLinks?.map((link, index) => {
                return (
                  <ListGroup.Item
                    key={'alternate-link' + index}
                    // variant={(link.suggestedMatchId === alternateSelected?.suggestedMatchId ? 'primary' : null)}
                    onClick={() => setAlternateSelected(link)}
                    action
                  >
                    <Row className="d-flex">
                      <Col xs={'auto'} className={'me-1'}>
                        <Form.Check
                          checked={link.suggestedMatchId === alternateSelected?.suggestedMatchId}
                          type={'radio'}
                          // onChange={() => setAlternateSelected(link)}
                          readOnly
                        />
                      </Col>
                      <Col>{link.beckettDescriptionClean}</Col>
                    </Row>
                  </ListGroup.Item>
                );
              })
            )}
          </ListGroup>
          <Form.Text></Form.Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose} disabled={!alternateSelected}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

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
                  possibleValues={CATEGORIES}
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
          </Row>
          <Row>
            {pendingRetrieval ? (
              <Loading size="lg" />
            ) : (
              <Table striped bordered hover size="sm">
                <thead>
                  <tr>
                    <th>Listing Name</th>
                    <th>Matched PGS Catalog Item</th>
                    <th>Date</th>
                    <th>eBay URL</th>
                    <th>Controls</th>
                  </tr>
                </thead>
                <tbody>
                  {suggestedLinks?.map((link, index) => {
                    return (
                      <tr key={'suggested-link' + index}>
                        <td>{link.auctionTitleClean}</td>
                        <td>{link.beckettDescriptionClean}</td>
                        <td>{link.dateSold}</td>
                        <td>
                          <a href={link.ebayUrl} target="_blank">
                            {link.ebayUrl}
                          </a>
                        </td>
                        <td>
                          <ButtonGroup>
                            <Button
                              variant="success"
                              onClick={() =>
                                handleStatusChange(link.ebayId, VALIDATION_STATUSES.validated, 'approval', link)
                              }
                              disabled={
                                pendingSubmissions[link.ebayId]?.approval ||
                                pendingSubmissions[link.ebayId]?.rejection ||
                                pendingSubmissions[link.ebayId]?.change
                              }
                            >
                              {pendingSubmissions[link.ebayId]?.approval ? <Loading size="sm" /> : 'Approve'}
                            </Button>
                            <Button
                              variant="warning"
                              onClick={() =>
                                handleStatusChange(link.ebayId, VALIDATION_STATUSES.devalidated, 'rejection')
                              }
                              disabled={
                                pendingSubmissions[link.ebayId]?.approval ||
                                pendingSubmissions[link.ebayId]?.rejection ||
                                pendingSubmissions[link.ebayId]?.change
                              }
                            >
                              {pendingSubmissions[link.ebayId]?.rejection ? <Loading size="sm" /> : 'Reject'}
                            </Button>
                            <Button variant="secondary" onClick={() => handleEditClick(link)}>
                              Edit
                            </Button>
                          </ButtonGroup>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            )}
          </Row>
          <Row>
            <Button variant="outline-secondary" className="w-100">
              More
            </Button>
          </Row>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ParserValidation;
