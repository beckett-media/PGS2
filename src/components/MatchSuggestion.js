import { useState } from 'react';
import { Button, ButtonGroup, Col, Form, InputGroup, ListGroup, Row, Tab, Tabs } from 'react-bootstrap';
import { BsSearch } from 'react-icons/bs';
import Modal from 'react-bootstrap/Modal';
import Loading from '../components/Loading';
import SearchableDropdown from '../components/SearchableDropdown';
import { VALIDATION_STATUSES } from '../utils/constants';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import { GRADERS_LIST, GRADES_LIST } from '../utils/constants';

const MatchSuggestion = ({ link }) => {
  const oauthToken = useContext(TokenContext);

  // pending request states
  const [pendingApproval, setPendingApproval] = useState(false);
  const [pendingRejection, setPendingRejection] = useState(false);
  const [pendingAlternates, setPendingAlternates] = useState(false);
  const [pendingLinkEdit, setPendingLinkEdit] = useState(false);
  const [pendingSearch, setPendingSearch] = useState(false);

  // state for determining if suggestion has been approved / rejected
  const [suggestionConsumed, setSuggestionConsumed] = useState(false);

  // edit modal states
  const [alternateLinks, setAlternateLinks] = useState();
  const [alternateSelected, setAlternateSelected] = useState();
  const [grade, setGrade] = useState(link.grade);
  const [gradedBy, setGradedBy] = useState(link.gradedBy);
  const [editQueryMode, setEditQueryMode] = useState('suggested');
  const [searchQuery, setSearchQuery] = useState('');
  const [queryLinks, setQueryLinks] = useState();

  // modal state
  const [show, setShow] = useState(false);

  // modal functions
  const handleClose = () => {
    setAlternateSelected(null);
    setShow(false);
  };
  const handleShow = () => setShow(true);

  // Click handlers
  const handleEditClick = () => {
    setPendingAlternates(true);
    handleShow();
    API.getAlternateEbayLinks(oauthToken, link.ebayId)
      .then((results) => {
        let cleanData = [];
        results.forEach((result) => {
          cleanData.push({
            beckettDescriptionClean: result[0],
            suggestedMatchId: result[1],
            itemId: result[2],
          });
        });
        setAlternateLinks(cleanData);
        setPendingAlternates(false);
      })
      .catch((error) => {
        console.error('ERRROR', error);
        alert('Alternate Links Retrieval! ' + error);
        setPendingAlternates(false);
      });
  };

  // get pgs records from description search
  const getRecordsSearch = () => {
    setPendingSearch(true);
    API.alternateRecordSearch(oauthToken, searchQuery, 20)
      .then((results) => {
        let cleanData = [];
        results.forEach((result) => {
          cleanData.push({
            itemId: result[0],
            beckettDescriptionClean: result[1],
          });
        });
        setQueryLinks(cleanData);
        setPendingSearch(false);
      })
      .catch((error) => {
        console.error('Error:', error);
        alert('Record Search Failed!', error);
        setPendingSearch(false);
      });
  };

  // handle submissions
  const handleStatusChange = (ebayId, status, isApprovalSubmission) => {
    isApprovalSubmission ? setPendingApproval(true) : setPendingRejection(true);
    API.changeEbayLinkValidationStatus(oauthToken, ebayId, status)
      .then((returnVal) => {
        setPendingApproval(false);
        setPendingRejection(false);
        setSuggestionConsumed(true);
      })
      .catch((error) => {
        console.error('ERROR:', error);
        alert('Submission Failed!', error);
        setPendingApproval(false);
        setPendingRejection(false);
      });
  };
  // handle link change and approval
  const changeLink = () => {
    setPendingLinkEdit(true);
    handleClose();
    API.changeEbayLink(oauthToken, link.ebayId, grade, gradedBy, alternateSelected?.itemId)
      .then((returnVal) => {
        setPendingLinkEdit(false);
        setSuggestionConsumed(true);
      })
      .catch((error) => {
        console.error('ERROR:', error);
        alert('Link Change Failed! (Work in progress)', error);
        setPendingLinkEdit(false);
      });
  };

  // rendering logic
  let alternatives = null;
  if (editQueryMode === 'suggested') {
    alternatives = alternateLinks;
  } else if (editQueryMode === 'searched') {
    alternatives = queryLinks;
  }

  return (
    <>
      <Modal show={show} onHide={handleClose} size="lg" /*backdrop='static'*/>
        <Modal.Header closeButton>
          <Modal.Title>Edit eBay Parser Match</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h5>{link.auctionTitleClean}</h5>
          <Row>
            <Col>
              <Form.Label>Select Grade:</Form.Label>
            </Col>
            <Col>
              <SearchableDropdown
                value={gradedBy}
                possibleValues={GRADERS_LIST}
                handleValueChange={(value) => setGradedBy(value)}
                //disabled={grade.id === ''}
              />
            </Col>
            <Col>
              <SearchableDropdown
                value={grade}
                possibleValues={GRADES_LIST}
                handleValueChange={(value) => setGrade(value)}
              />
            </Col>
          </Row>
          <Form.Label>Select match:</Form.Label>
          <Tabs activeKey={editQueryMode} onSelect={(key) => setEditQueryMode(key)} className="mb-3">
            <Tab eventKey="suggested" title="Suggested"></Tab>
            <Tab eventKey="searched" title="Look up">
              <InputGroup className="mb-3">
                <Form.Control
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="PGS record ebay description"
                />
                <Button onClick={getRecordsSearch}>
                  <BsSearch />
                </Button>
              </InputGroup>
            </Tab>
          </Tabs>
          <ListGroup variant="flush">
            {(pendingAlternates && editQueryMode === 'suggested') || (pendingSearch && editQueryMode === 'searched') ? (
              <Loading size="lg" />
            ) : (
              alternatives?.map((altLink, index) => {
                return (
                  <ListGroup.Item
                    key={'alternate-link' + index}
                    onClick={() => {
                      altLink.itemId === alternateSelected?.itemId
                        ? setAlternateSelected(null)
                        : setAlternateSelected(altLink);
                    }}
                    action
                  >
                    <Row className="d-flex">
                      <Col xs={'auto'} className={'me-1'}>
                        <Form.Check checked={altLink.itemId === alternateSelected?.itemId} type={'radio'} readOnly />
                      </Col>
                      <Col>{altLink.beckettDescriptionClean}</Col>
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
          <Button
            variant="primary"
            onClick={changeLink}
            disabled={!alternateSelected && grade === link.grade && gradedBy === link.gradedBy}
          >
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {suggestionConsumed ? null : (
        <tr>
          <td>{link.beckettDescriptionClean}</td>
          <td>
            <a href={link.ebayUrl} target="_blank" style={{ textDecoration: 'none' }}>
              {link.auctionTitleClean}
            </a>
          </td>
          <td>
            {link.salePrice ? '$' : null}
            {link.salePrice}
          </td>
          <td>
            {link.pricePercentage}
            {link.pricePercentage ? '%' : null}
          </td>
          <td>
            {link.pgsPrice ? '$' : null}
            {link.pgsPrice}
          </td>
          <td>
            {link.gradedBy === 'raw' ? null : link.gradedBy} {link.grade === 'raw' ? null : link.grade}
          </td>
          <td>{link.dateSold}</td>
          <td>
            <ButtonGroup>
              <Button
                variant="success"
                onClick={() => handleStatusChange(link.ebayId, VALIDATION_STATUSES.validated, true)}
                disabled={pendingApproval || pendingRejection || pendingLinkEdit}
              >
                {pendingApproval ? <Loading size="sm" /> : 'Approve'}
              </Button>
              <Button
                variant="warning"
                onClick={() => handleStatusChange(link.ebayId, VALIDATION_STATUSES.devalidated, false)}
                disabled={pendingApproval || pendingRejection || pendingLinkEdit}
              >
                {pendingRejection ? <Loading size="sm" /> : 'Reject'}
              </Button>
              <Button
                variant="secondary"
                onClick={handleEditClick}
                disabled={pendingApproval || pendingRejection || pendingLinkEdit}
              >
                {pendingLinkEdit ? <Loading size="sm" /> : 'Edit'}
              </Button>
            </ButtonGroup>
          </td>
        </tr>
      )}
    </>
  );
};

export default MatchSuggestion;
