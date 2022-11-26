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
import * as items from '../functions/items';

const initialInputValues = {
  termType: 'Query For',
  term: '',
  inclusive: true,
};

const IntersectionSearch = ({ setSearch, setSetSearch }) => {
  const [inputValues, setInputValues] = useState(initialInputValues);
  const [terms, setTerms] = useState([]);
  const [query, setQuery] = useState(false);
  const [error, setError] = useState(false);
  const [nextId, setNextId] = useState(0);
  const [tableData, setTableData] = useState("")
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
      setTerms([...terms, { ...inputValues, id: nextId }]);
      setNextId(nextId + 1);
      setInputValues({
        ...inputValues,
        termType: initialInputValues['termType'],
        term: initialInputValues['term'],
      });
    }
  }
  async function handleToggleQuery(e) {
    e.preventDefault();
    if (!terms.length) return;
    if (!query) {
      items.intersectionSearchDriver(terms).then((res) => {
        setTableData(res)
      });
    }else {
        setTableData("")
    }
    setQuery(!query);
  }
  async function handleDeleteTerm(theId) {
    const copyTerms = [...terms];
    let i = terms.findIndex((element) => element['id'] === theId);
    delete copyTerms[i];
    setTerms(
      copyTerms.filter((element) => {
        return element !== null;
      })
    );
  }
  async function handleSave(e) {
    e.preventDefault();
    alert('Save now');
  }
  return (
    <Col className="d-flex flex-grow-1" style={{ 'flex-direction': 'column' }}>
      <Row className={'m-0' + (!query ? 'w-100 mx-auto mt-5' : 'w-100')}>
        <Card>
          <Card.Body>
            <Row className="justify-content-between m-0">
              <Col md={2} className="p-0">
                <SetIntersectionDropdown setSearch={setSearch} setSetSearch={setSetSearch}></SetIntersectionDropdown>
              </Col>
              <Col md={2}>
                <Row className="justify-content-end">
                  {query ? (
                    <Button variant="outline-dark" type="submit" onClick={handleToggleQuery}>
                      Edit Query
                    </Button>
                  ) : null}
                </Row>
              </Col>
            </Row>
            <Collapse in={query}>
              <Fade in={query}>
                <Row className="mt-3">
                  <div>
                    <div>
                      {terms.map((term) => (
                        <Badge className="m-1" text="dark" bg="light" key={term['id']}>
                          {term.inclusive ? 'Inc: ' : 'Exc: '}
                          {term['termType'] + ': ' + term['term']}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Row>
              </Fade>
            </Collapse>
            <Collapse in={!query}>
              <Fade in={!query}>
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
                        {terms.map((term) => (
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
                        ))}
                      </div>
                    </div>
                    <div className="mt-3 d-flex" style={{ 'flex-direction': 'column' }}>
                      <Button variant="success" type="submit" className="flex-grow-1" onClick={handleToggleQuery}>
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
      <Row className="flex-grow-1">
        <Collapse in={query}>
          <Fade in={query}>
            <Card>
              <Card.Body>
                 <QueryTable
                    data={tableData}
                    columnHeaders={["attributes", "baseItemId", "bookDescription", "cardNum", "cardSize", "cardSort", 
                        "character", "currentHighPrice", "currentLowPrice", "defaultDescription", "eBayCardDescription", "factor", "flags", "genre",
                        "gradedCardDescription", "itemId", "magDescription", "percentage", "playerName", "prop", "publishedHighPrice",
                        "publishedLowPrice", "runPrint", "serial", "setId", "setYear","sports", "teamName", "webDescription", "weight"]}
                    height={"75vh"}
                    />
              </Card.Body>
            </Card>
          </Fade>
        </Collapse>
      </Row>
      <Row>
        <Collapse in={query}>
          <Fade in={query}>
            <Button variant="success" type="submit" className="mt-3" onClick={handleSave}>
              Save Changes
            </Button>
          </Fade>
        </Collapse>
      </Row>
    </Col>
  );
};

export default IntersectionSearch;
