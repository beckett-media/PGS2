import { useState, useEffect } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { ButtonGroup, Container, Badge } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import Alert from 'react-bootstrap/Alert';
import { Form, Dropdown, Button, InputGroup } from 'react-bootstrap';
import SetIntersectionDropdown from './SetIntersectionDropdown';
import Fade from 'react-bootstrap/Fade';
import Collapse from 'react-bootstrap/Collapse';
import QueryTable from '../components/QueryTable';

const initialInputValues = {
  termType: 'Query For',
  term: '',
  inclusive: true,
};

export default function IntersectionSearch({
  searchType,
  setSearchType,
  intersectionTerms,
  setIntersectionTerms,
  queryActive,
  setQueryActive,
  handleQuerySubmit,
  pendingIntersection = false,
  width = 'small',
}) {
  const [inputValues, setInputValues] = useState(initialInputValues);
  const [error, setError] = useState(false);
  const [nextId, setNextId] = useState(0);

  const handleDropdownChange = (e) => {
    handleInputChange('termType', e.target.outerText);
  };
  const handleInputChange = (name, value) => {
    setInputValues({
      ...inputValues,
      [name]: value,
    });
  };
  async function handleSubmit(e) {
    e.preventDefault();
    if (inputValues['termType'] === 'Query For' || !inputValues['term']) {
      setError(true);
    } else {
      setIntersectionTerms([...intersectionTerms, { ...inputValues, id: nextId }]);
      setNextId(nextId + 1);
      setInputValues({
        ...inputValues,
        // termType: initialInputValues['termType'],
        term: initialInputValues['term'],
      });
    }
  }
  async function handleValidateAndSubmitQuery(e) {
    e.preventDefault();
    if (intersectionTerms.length === 0) {
      setError(true);
    } else {
      handleQuerySubmit(e);
    }
  }
  async function handleDeleteTerm(theId) {
    const copyTerms = [...intersectionTerms];
    let i = intersectionTerms.findIndex((element) => element['id'] === theId);
    delete copyTerms[i];
    setIntersectionTerms(
      copyTerms.filter((element) => {
        return element !== null;
      })
    );
  }
  return (
    <Row className={'m-0' + (!queryActive ? ' mx-auto mt-0' + (width === 'full' ? ' w-100' : ' w-75') : ' w-100')}>
      <Card>
        <Card.Body>
          <Row className="justify-content-between m-0">
            {setSearchType !== undefined ? (
              <Col md={2} className="p-0">
                <SetIntersectionDropdown
                  searchType={searchType}
                  setSearchType={setSearchType}
                  setQueryActive={setQueryActive}
                ></SetIntersectionDropdown>
              </Col>
            ) : (
              <Col className="px-0">
                <h3>Intersection Search</h3>
              </Col>
            )}
            <Col md={2}>
              <Row className="justify-content-end">
                {queryActive ? (
                  <Button variant="outline-dark" type="submit" onClick={handleQuerySubmit}>
                    Edit Query
                  </Button>
                ) : null}
              </Row>
            </Col>
          </Row>
          {queryActive ? (
            <Collapse in={queryActive}>
              <Fade in={queryActive}>
                <Row className="mt-3 d-flex">
                  <Col>
                    {intersectionTerms
                      ? intersectionTerms.map((term, index) => (
                          <Badge className="m-1" text="dark" bg="light" key={'intersect-term-' + index}>
                            {term.inclusive ? 'Inc: ' : 'Exc: '}
                            {term['termType'] + ': ' + term['term']}
                          </Badge>
                        ))
                      : null}
                  </Col>
                  <Col className="align-self-center justify-content-center">
                    {pendingIntersection ? (
                      <h4>
                        <Badge className="m-1" text="danger" bg="light">
                          Intersection search in progress
                        </Badge>
                      </h4>
                    ) : null}
                  </Col>
                </Row>
              </Fade>
            </Collapse>
          ) : null}
          <Collapse in={!queryActive}>
            <Fade in={!queryActive}>
              <div className="">
                <Collapse in={error}>
                  <Fade in={error}>
                    <Row className="">
                      <div className="text-wrap w-100 mt-4">
                        Please select a query type, enter a phrase and choose whether to include or exclude the term
                        from the query.
                      </div>
                    </Row>
                  </Fade>
                </Collapse>
                <Row>
                  <Form onSubmit={handleSubmit}>
                    <InputGroup>
                      <Col>
                        <Row className="mx-0 mt-4">
                          <Form.Control
                            type="text"
                            placeholder="Enter Term"
                            aria-label="Term"
                            aria-describedby="term"
                            name="term"
                            value={inputValues.term}
                            onChange={(e) => {
                              handleInputChange('term', e.target.value);
                            }}
                          />
                        </Row>
                        <Row className="d-flex mt-3" style={{ flexDirection: 'row' }}>
                          <Col className="mx-0 pr-0">
                            <Dropdown className="d-inline w-100">
                              <Dropdown.Toggle id="dropdown-term-type" className="w-100">
                                {inputValues['termType']}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                <Dropdown.Item onClick={handleDropdownChange}>Player Name</Dropdown.Item>
                                <Dropdown.Item onClick={handleDropdownChange}>Attribute</Dropdown.Item>
                                <Dropdown.Item onClick={handleDropdownChange}>Set</Dropdown.Item>
                                <Dropdown.Item onClick={handleDropdownChange}>Set Type</Dropdown.Item>
                                <Dropdown.Item onClick={handleDropdownChange}>Year</Dropdown.Item>
                                <Dropdown.Item onClick={handleDropdownChange}>Brand</Dropdown.Item>
                                <Dropdown.Item onClick={handleDropdownChange}>Team Name</Dropdown.Item>
                                <Dropdown.Item onClick={handleDropdownChange}>Manufacturer</Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </Col>
                          <Col className="mx-0 px-0">
                            <InputGroup.Text>
                              <Form.Switch
                                id="inclusive-switch"
                                label={inputValues['inclusive'] ? 'Include' : 'Exclude'}
                                checked={inputValues['inclusive']}
                                onChange={(e) => {
                                  handleInputChange('inclusive', !inputValues['inclusive']);
                                }}
                                className="ml-2 mr-2"
                              />
                            </InputGroup.Text>
                          </Col>
                          <Col>
                            <Button variant="primary" type="submit" className="h-100 w-100">
                              Add to Query
                            </Button>
                          </Col>
                        </Row>
                      </Col>
                    </InputGroup>
                  </Form>
                </Row>
                <Row className="d-flex justify-content-between p-0 ml-4 mt-5">
                  <div>
                    <h5>Query Terms</h5>
                    <div>
                      {intersectionTerms
                        ? intersectionTerms.map((term, index) => (
                            <Badge
                              onClick={(e) => {
                                e.preventDefault();
                                handleDeleteTerm(term['id']);
                              }}
                              className="m-1"
                              bg={term['inclusive'] ? 'success' : 'danger'}
                              key={'intersect-term-' + index}
                            >
                              {term.inclusive ? 'Inc: ' : 'Exc: '}
                              {term['termType'] + ': ' + term['term']}
                            </Badge>
                          ))
                        : null}
                    </div>
                  </div>
                  <div className="mt-3 d-flex" style={{ flexDirection: 'column' }}>
                    <Button
                      variant="success"
                      type="submit"
                      onClick={handleValidateAndSubmitQuery}
                      disabled={pendingIntersection}
                    >
                      Search for Intersection
                    </Button>
                  </div>
                </Row>
              </div>
            </Fade>
          </Collapse>
        </Card.Body>
      </Card>
    </Row>
  );
}
