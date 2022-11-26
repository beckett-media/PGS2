import { useState, useEffect } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { ButtonGroup, Container, Badge } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import { Form, Dropdown, Button, InputGroup } from "react-bootstrap";
import SetIntersectionDropdown from "./SetIntersectionDropdown";
import QueryTable from '../components/QueryTable';

const initialInputValues = {
  termType: "Query For",
  term: "",
  inclusive: true
}

const IntersectionSearch = ({ setSearch, setSetSearch }) => {
  const [inputValues, setInputValues] = useState(initialInputValues);
  const [terms, setTerms] = useState([]);
  const [query, setQuery] = useState(false);
  const handleDropdownChange = (e) => {
    handleInputChange('termType', e.target.outerText)
  }
  const handleInputChange = (name, value) => {
    setInputValues({
      ...inputValues,
      [name]: value,
    });
  };
  async function handleSubmit(e) {
    e.preventDefault()
    if ((inputValues['termType'] === "Query For") || (!inputValues['term'])) return;
    setTerms([...terms, inputValues])
    setInputValues({
      ...inputValues,
      "termType": initialInputValues["termType"],
      "term": initialInputValues["term"]
    });
  }
  async function handleToggleQuery(e) {
    e.preventDefault()
    if (!terms.length && !terms.length) return;
    setQuery(!query);
  }
  return (
    <>
      <div className="w-75 mx-auto">
        <Card>
          <Card.Body>
            <Row className="justify-content-between">
              <Col md={2}>
                <SetIntersectionDropdown
                  setSearch={setSearch}
                  setSetSearch={setSetSearch}></SetIntersectionDropdown>
              </Col>
              <Col md={2}>
                <Row className="justify-content-end">
                  {query ?
                    <Button
                      variant="outline-dark"
                      type="submit"
                      onClick={handleToggleQuery}
                    >Edit Query</Button> : null
                  }
                </Row>

              </Col>
            </Row>
            {query ? <Row className="mt-3">
              <div>
                <div>
                  {terms.map((term) => (<Badge className="m-1" text="dark" bg="light" key={term['term']}>{term.inclusive ? "Inc: " : "Exc: "}{term['termType'] + ": " + term['term']}</Badge>))}
                </div>
              </div>
            </Row> : null}
            {!query ?
              <div>
                <Row className="mt-5">
                  <Form onSubmit={handleSubmit}>
                    <InputGroup>
                      <Dropdown className="d-inline">
                        <Dropdown.Toggle id="dropdown-term-type">
                          {inputValues['termType']}
                        </Dropdown.Toggle>
                        <Dropdown.Menu >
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
                        name='term'
                        value={inputValues.term}
                        onChange={e => { handleInputChange('term', e.target.value) }} />
                      <InputGroup.Text>
                        <Form.Switch
                          id="inclusive-switch"
                          label={inputValues['inclusive'] ? "Include" : "Exclude"}
                          checked={inputValues['inclusive']}
                          onChange={e => { handleInputChange('inclusive', !inputValues['inclusive']) }}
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
                  <Col className="">
                    <div>
                      <h5>Query Terms</h5>
                      <div>
                        {terms.map((term) => (<Badge className="m-1" bg={term.inclusive ? "success" : "danger"} key={term['term']}>{term.inclusive ? "Inc: " : "Exc: "}{term['termType'] + ": " + term['term']}</Badge>))}
                      </div>
                    </div>
                  </Col>
                  <Col md={2} className="align-self-end p-0">
                    <Button variant="success" type="submit" className="mt-3" onClick={handleToggleQuery}>
                      Search for Intersection
                    </Button>
                  </Col>
                </Row>
              </div>
              : null}
          </Card.Body>
        </Card >
      </div>
      {query ? <Card className='mt-5'>
        <Card.Body>
          <QueryTable />
        </Card.Body>
      </Card> : null}
    </>
  );
};

export default IntersectionSearch;