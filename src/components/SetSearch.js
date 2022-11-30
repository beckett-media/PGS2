import { useEffect, useState } from 'react';
import SetIntersectionDropdown from './SetIntersectionDropdown';
import { Form, Dropdown, Button, InputGroup, Collapse, Fade, Badge } from 'react-bootstrap';
import SearchableDropdown from './SearchableDropdown';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { Container } from 'react-bootstrap';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';

const initialInputValues = {
  setName: '',
  setYear: '',
  setCategory: { name: 'Category', id: 0 },
};
export default function SetSearch({
  searchType,
  setSearchType,
  setSetResultsData,
  queryActive,
  setQueryActive,
  setHideSetResults,
  setPendingSetSearch,
}) {
  const oauthtoken = useContext(TokenContext);

  const [inputValues, setInputValues] = useState(initialInputValues);
  let categories = [
    [687027, 'Australian Rules FB'],
    [185223, 'Baseball'],
    [185226, 'Basketball'],
    [367265, 'Boxing'],
    [681113, 'Cricket'],
    [366837, 'Figurines'],
    [185224, 'Football'],
    [687030, 'Funko'],
    [186451, 'Golf'],
    [185225, 'Hockey'],
    [485146, 'MiscSports'],
    [475770, 'MMA'],
    [367307, 'Multisport'],
    [468286, 'Non-Sports'],
    [477173, 'Pokemon'],
    [186450, 'Racing'],
    [681114, 'Rugby'],
    [364957, 'Soccer'],
    [364955, 'Tennis'],
    [364956, 'Wrestling'],
  ].sort((a, b) => (a[1] > b[1] ? 1 : b[1] > a[1] ? -1 : 0));

  const handleInputChange = (name, value) => {
    setInputValues({
      ...inputValues,
      [name]: value,
    });
  };
  const handleToggleQuery = () => {
    setQueryActive(!queryActive);
  };
  async function handleSubmit(e) {
    e.preventDefault();
    setQueryActive(true);
    setHideSetResults(false);
    setPendingSetSearch(true);
    API.getSets(oauthtoken, inputValues.setName, inputValues.setYear, inputValues.setCategory.id)
      .then((searchResults) => {
        setSetResultsData(searchResults);
        setPendingSetSearch(false);
      })
      .catch((error) => {
        console.error('ERROR:', error);
        alert('Call Failed! ' + error);
        setPendingSetSearch(false);
      });
  }

  return (
    <div className={!queryActive ? 'w-25 mx-auto mt-5 p-0' : 'h-3'}>
      {!queryActive ? (
        <Collapse in={!queryActive}>
          <Fade in={!queryActive}>
            <Card>
              <Card.Body>
                <Col className="mb-3 d-flex justify-content-between">
                  <Row md={1}>
                    <SetIntersectionDropdown
                      searchType={searchType}
                      setSearchType={setSearchType}
                      setQueryActive={setQueryActive}
                    ></SetIntersectionDropdown>
                  </Row>
                  <Row></Row>
                </Col>
                <Col className="d-flex flex-column justify-content-center align-items-center">
                  <Form onSubmit={handleSubmit}>
                    <Row className="mb-2">
                      <InputGroup>
                        <InputGroup.Text className="w-3">Set Name</InputGroup.Text>
                        <Form.Control
                          type="text"
                          placeholder="Enter Set Name"
                          aria-label="Set Name"
                          aria-describedby="set-name"
                          name="setName"
                          value={inputValues.setName}
                          onChange={(e) => {
                            handleInputChange('setName', e.target.value);
                          }}
                        />
                      </InputGroup>
                    </Row>
                    <Row className="mb-2">
                      <InputGroup>
                        <InputGroup.Text>Set Year</InputGroup.Text>
                        <Form.Control
                          type="text"
                          placeholder="Enter Set Year"
                          aria-label="Set year"
                          aria-describedby="set-year"
                          name="setYear"
                          value={inputValues.setYear}
                          onChange={(e) => {
                            handleInputChange('setYear', e.target.value);
                          }}
                        />
                      </InputGroup>
                    </Row>
                    <Row className="mb-2">
                      <InputGroup>
                        {/* <InputGroup.Text>Category</InputGroup.Text> */}
                        <SearchableDropdown
                          value={inputValues.setCategory}
                          handleValueChange={(e) => {
                            handleInputChange('setCategory', e);
                          }}
                          possibleValues={
                            categories
                              ? categories.map((category) => {
                                  return { name: category[1], id: category[0] };
                                })
                              : ['']
                          }
                        />
                      </InputGroup>
                    </Row>
                    <Row>
                      <Button variant="success" type="submit">
                        Search
                      </Button>
                    </Row>
                  </Form>
                </Col>
              </Card.Body>
            </Card>
          </Fade>
        </Collapse>
      ) : (
        <Collapse in={queryActive}>
          <Fade in={queryActive}>
            <Card
              style={{
                height: '4vh',
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '3px',
              }}
            >
              <Card.Body className="row d-flex justify-content-between" style={{ flexDirection: 'row' }}>
                <Col className="px-0">
                  <SetIntersectionDropdown
                    searchType={searchType}
                    setSearchType={setSearchType}
                    setQueryActive={setQueryActive}
                  ></SetIntersectionDropdown>
                </Col>
                <Col className="align-self-center">
                  <Row className="align-items-center">
                    <Badge className="m-1" text="dark" bg="light">
                      Set Name: {inputValues.setName}
                    </Badge>
                  </Row>
                </Col>
                <Col className="align-self-center">
                  <Row className="align-items-center">
                    <Badge className="m-1" text="dark" bg="light">
                      Set Year: {inputValues.setYear}
                    </Badge>
                  </Row>
                </Col>
                <Col className="align-self-center">
                  <Row className="align-items-center">
                    <Badge className="m-1" text="dark" bg="light">
                      Category: {inputValues.setCategory.name}
                    </Badge>
                  </Row>
                </Col>
                <Col className="d-flex justify-content-end px-0" style={{ flexDirection: 'row' }}>
                  <Button onClick={handleToggleQuery} variant="light" style={{ alignSelf: 'flex-end' }}>
                    Edit Search
                  </Button>
                </Col>
              </Card.Body>
            </Card>
          </Fade>
        </Collapse>
      )}
    </div>
  );
}
