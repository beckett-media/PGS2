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

export default function IntersectionSearch ({ setSearch, setSetSearch, intersectionTerms, setIntersectionTerms, queryActive, handleToggleQuery }) {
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
        termType: initialInputValues['termType'],
        term: initialInputValues['term'],
      });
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
      <Row className={'m-0' + (!queryActive ? ' mx-auto mt-5' : ' w-100')}>
        <Card>
          <Card.Body>
            <Row className="justify-content-between m-0">
              <Col md={2} className="p-0">
                <SetIntersectionDropdown setSearch={setSearch} setSetSearch={(args)=>{setSetSearch(args)}}></SetIntersectionDropdown>
              </Col>
              <Col md={2}>
                <Row className="justify-content-end">
                  {queryActive ? (
                    <Button variant="outline-dark" type="submit" onClick={handleToggleQuery}>
                      Edit Query
                    </Button>
                  ) : null}
                </Row>
              </Col>
            </Row>
            <Collapse in={queryActive}>
              <Fade in={queryActive}>
                <Row className="mt-3">
                  <div>
                    <div>
                      {console.log(intersectionTerms)}
                      {intersectionTerms ? intersectionTerms.map((term) => (
                        <Badge className="m-1" text="dark" bg="light" key={term['id']}>
                          {term.inclusive ? 'Inc: ' : 'Exc: '}
                          {term['termType'] + ': ' + term['term']}
                        </Badge>
                      )) : null}
                    </div>
                  </div>
                </Row>
              </Fade>
            </Collapse>
            <Collapse in={!queryActive}>
              <Fade in={!queryActive}>
                <div className="mt-5">
                  <Collapse in={error}>
                    <Fade in={error}>
                      <Row className="">
                        <div className="text-wrap w-100 mb-4">
                          Please select a query type, enter a phrase and choose whether to include or exclude the term
                          from the query.
                        </div>
                      </Row>
                    </Fade>
                  </Collapse>
                  <Row>
                    <Form onSubmit={handleSubmit}>
                      <InputGroup>
                        <Dropdown className="d-inline">
                          <Dropdown.Toggle id="dropdown-term-type">{inputValues['termType']}</Dropdown.Toggle>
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
                        <Button variant="primary" type="submit">
                          Add to Query
                        </Button>
                      </InputGroup>
                    </Form>
                  </Row>
                  <Row className="d-flex justify-content-between p-0 ml-4 mt-5">
                    <div>
                      <h5>Query Terms</h5>
                      <div>
                        {intersectionTerms ? intersectionTerms.map((term) => (
                          <Badge
                            onClick={(e) => {
                              e.preventDefault();
                              handleDeleteTerm(term['id']);
                            }}
                            className="m-1"
                            bg={term['inclusive'] ? 'success' : 'danger'}
                            key={term['term']}
                          >
                            {term.inclusive ? 'Inc: ' : 'Exc: '}
                            {term['termType'] + ': ' + term['term']}
                          </Badge>
                        )) : null}
                      </div>
                    </div>
                    <div className="mt-3 d-flex" style={{ 'flexDirection': 'column' }}>
                      <Button variant="success" type="submit" onClick={handleToggleQuery}>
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
};