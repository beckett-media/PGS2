import { useEffect, useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import SearchableDropdown from './SearchableDropdown';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import * as API from '../services/API';
import Loading from './Loading';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import { AiOutlineSearch } from 'react-icons/ai';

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

  const [pendingSearch, setPendingSearch] = useState(false);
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
    setPendingSearch(true);
    setPendingSetSearch(true);
    API.getSets(oauthtoken, inputValues.setName, inputValues.setYear, inputValues.setCategory.id)
      .then((searchResults) => {
        setSetResultsData(searchResults);
        setPendingSearch(false);
        setPendingSetSearch(false);
      })
      .catch((error) => {
        console.error('ERROR:', error);
        alert('Call Failed! ' + error);
        setPendingSearch(false);
        setPendingSetSearch(false);
      });
  }

  return (
    <div className="w-100 p-0 border rounded p-4 bg-light">
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md="6" lg="5" className="mb-sm-2 mb-xs-2 mb-lg-0">
            <InputGroup>
              <InputGroup.Text>Name</InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Set name"
                aria-label="Set Name"
                aria-describedby="set-name"
                name="setName"
                value={inputValues.setName}
                onChange={(e) => {
                  handleInputChange('setName', e.target.value);
                }}
              />
            </InputGroup>
          </Col>
          <Col md="6" lg="3" className="mb-md-2 mb-sm-2 mb-xs-2 mb-lg-0">
            <InputGroup>
              <InputGroup.Text>Year</InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Set year"
                aria-label="Set year"
                aria-describedby="set-year"
                name="setYear"
                value={inputValues.setYear}
                onChange={(e) => {
                  handleInputChange('setYear', e.target.value);
                }}
              />
            </InputGroup>
          </Col>
          <Col md="4" lg="2" className="mb-sm-2 mb-xs-2 mb-lg-0">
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
          </Col>
          <Col md="2">
            {pendingSearch ? (
              <Loading />
            ) : (
              <Button variant="info" type="submit" className="w-100 text-white">
                Search
                <AiOutlineSearch size={20} className="ms-2" />
              </Button>
            )}
          </Col>
        </Row>
      </Form>
    </div>
  );
}
