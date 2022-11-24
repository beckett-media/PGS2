import { useState, useEffect } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { ButtonGroup, Container } from 'react-bootstrap';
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
  const [inclusiveTerms, setInclusiveTerms] = useState([]);
  const [exclusiveTerms, setExclusiveTerms] = useState([]);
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
    if (!inputValues['inclusive']) {
      setExclusiveTerms([...exclusiveTerms, inputValues])
      console.log(inputValues)
    } else {
      setInclusiveTerms([...inclusiveTerms, inputValues])
    }
    setInputValues(initialInputValues);
  }
  async function handleToggleQuery(e) {
    e.preventDefault()
    if (!inclusiveTerms.length && !exclusiveTerms.length) return;
    if (!query) {
      alert("Cool Palantir magic ...");
    }
    setQuery(!query);
  }
  return (
    <Card>
      <Card.Body>
        <Row className="justify-content-between">
          <Col md={2}>
            <SetIntersectionDropdown
              setSearch={setSearch}
              setSetSearch={setSetSearch}></SetIntersectionDropdown>
          </Col>
          <Col md={{ span: "auto" }}><h2 className="text-center">Intersection Search</h2></Col>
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
        {query ? <QueryTable /> :
          <Row className="mb-3 mt-5">
            <Col md={8}>
              <Form onSubmit={handleSubmit}>
                <Row>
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
                    <Button variant="success" type="submit">
                      Add to Query
                    </Button>
                  </InputGroup>
                </Row>
              </Form>
            </Col>
            <Col md={4}>
              <h5>Included Terms</h5>
              <div className="form-group">
                <select multiple className="form-control" id="includedTerms">
                  {inclusiveTerms.map((term) => (<option key={term['term']}>{term['termType'] + ": " + term['term']}</option>))}
                </select>
              </div>
              <h5>Excluded Terms</h5>
              <div className="form-group">
                <select multiple className="form-control" id="excludedTerms">
                  {exclusiveTerms.map((term) => (<option key={term['term']}>{term['termType'] + ": " + term['term']}</option>))}
                </select>
              </div>
              <Button variant="dark" type="submit" className="mt-3" onClick={handleToggleQuery}>
                Search for Intersection
              </Button>
            </Col>
          </Row>
        }
      </Card.Body>
    </Card >
  );
};

export default IntersectionSearch;