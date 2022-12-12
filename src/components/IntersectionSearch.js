import styles from './IntersectionSearch.scss';
import { useState, useEffect } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Form, Dropdown, Button, InputGroup, Badge } from 'react-bootstrap';
import { AiOutlinePlus, AiOutlineCloseCircle, AiOutlineEdit, AiOutlineSearch } from 'react-icons/ai';
import Loading from './Loading';

const initialInputValues = {
  termType: 'Query For',
  term: '',
  inclusive: true,
};

export default function IntersectionSearch({
  intersectionTerms,
  setIntersectionTerms,
  queryActive,
  handleQuerySubmit,
  pendingIntersection = false,
  width = 'small',
  hasUnsavedChanges,
  handleSaveChangesClick,
  savingChanges,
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
    <div className="w-100 p-0 border rounded p-4 bg-light">
      {!queryActive && (
        <>
          {error && (
            <Row className="text-wrap text-danger mb-2">
              <Col>
                Please select a query type, enter a phrase and choose whether to include or exclude the term from the
                query.
              </Col>
            </Row>
          )}
          <Form onSubmit={handleSubmit}>
            <Row className="row-cols-lg-4 gy-3">
              <Col lg="6">
                <div className="d-flex">
                  <InputGroup>
                    <Button
                      variant={inputValues.inclusive ? 'success' : 'danger'}
                      className="text-white"
                      onClick={(e) => {
                        handleInputChange('inclusive', !inputValues['inclusive']);
                      }}
                    >
                      {inputValues.inclusive ? 'Include' : 'Exclude'}
                    </Button>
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
                  </InputGroup>
                </div>
              </Col>
              <Col>
                <Dropdown className="d-inline w-100">
                  <Dropdown.Toggle variant="info" id="dropdown-term-type" className="w-100 text-white">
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
                    <Dropdown.Item onClick={handleDropdownChange}>Sport</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </Col>
              <Col>
                <Button variant="info" type="submit" className="h-100 w-100 text-white">
                  Add to Query <AiOutlinePlus />
                </Button>
              </Col>
              <Col>
                {hasUnsavedChanges ? (
                  <Button
                    variant="info"
                    onClick={handleSaveChangesClick}
                    disabled={savingChanges}
                    className="h-100 w-100 text-white"
                  >
                    Save changes
                  </Button>
                ) : null}
              </Col>
            </Row>
          </Form>
          <Row className="d-flex align-items-start mt-3">
            <h5>Query Terms</h5>
            <div>
              {intersectionTerms &&
                intersectionTerms.map((term, index) => (
                  <Badge
                    onClick={(e) => {
                      e.preventDefault();
                      handleDeleteTerm(term['id']);
                    }}
                    className="m-1 p-1 px-2 d-flex-inline align-items-center query-term"
                    bg={term['inclusive'] ? 'success' : 'danger'}
                    key={'intersect-term-' + index}
                  >
                    {term.inclusive ? 'Inc: ' : 'Exc: '}
                    {term['termType'] + ': ' + term['term']}
                    <AiOutlineCloseCircle size="15" className="ms-2" />
                  </Badge>
                ))}
            </div>
          </Row>
          <Row>
            <div className="mt-3 d-flex flex-column">
              <Button
                className="text-white"
                variant="info"
                type="submit"
                onClick={handleValidateAndSubmitQuery}
                disabled={pendingIntersection}
              >
                Search for Intersection
                <AiOutlineSearch size="20" className="ms-2" />
              </Button>
            </div>
          </Row>
        </>
      )}

      {queryActive && (
        <>
          <Row>
            <Col>
              <Button variant="info" className="text-white" type="submit" onClick={handleQuerySubmit}>
                {!pendingIntersection && (
                  <>
                    Edit Query <AiOutlineEdit />
                  </>
                )}
                {pendingIntersection && <Loading size="sm" />}
              </Button>
            </Col>
          </Row>
          <Row className="mt-3 d-flex">
            <h5>Query Terms</h5>
            <Col>
              {intersectionTerms &&
                intersectionTerms.map((term, index) => (
                  <Badge
                    className="m-1 p-1 px-2 d-flex-inline align-items-center"
                    key={'intersect-term-' + index}
                    bg={term.inclusive ? 'success' : 'danger'}
                  >
                    {term.inclusive ? 'Inc: ' : 'Exc: '}
                    {term['termType'] + ': ' + term['term']}
                  </Badge>
                ))}
            </Col>
            <Col>
              {hasUnsavedChanges ? (
                <Button
                  variant="info"
                  onClick={handleSaveChangesClick}
                  disabled={savingChanges}
                  className="float-right text-white"
                >
                  Save changes
                </Button>
              ) : null}
            </Col>
          </Row>
        </>
      )}
    </div>
  );
}
