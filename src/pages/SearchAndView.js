import { useState, useEffect } from 'react';
import { Container, Collapse, Fade } from 'react-bootstrap';
import SetSearch from '../components/SetSearch';
import IntersectionSearch from '../components/IntersectionSearch';
import QueryTable from '../components/QueryTable';
import SetInfo from '../components/SetInfo';
import SetResults from '../components/SetResults';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Form, Dropdown, Button, InputGroup } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';

const initialInputValues = {
  setMagDesc: '',
  setBookDesc: '',
  setWebDesc: '',
  setDefaultDesc: '',
  setGradedCardDesc: '',
  setFlags: '',
  setTypes: '',
  setManuf: '',
  setBrand: '',
  setMCBlurb: '',
  setReleaseDate: '',
  setBlurb: '',
};

const SearchAndView = () => {
  const oauthToken = useContext(TokenContext);

  // SetInfo values
  const [inputValues, setInputValues] = useState(initialInputValues);
  // Tables states
  // TODO: Retrieve card data in as a result of queries
  const [tableData, setTableData] = useState([]);
  const [tableDataRecieved, setTableDataRecieved] = useState(false);
  const [tableChanges, setTableChanges] = useState({});
  // Set vs Intersection search
  const [setSearch, setSetSearch] = useState(true);

  // Set Results Table
  const [setResultsData, setSetResultsData] = useState([]);
  // Query Terms Variable
  const [intersectionTerms, setIntersectionTerms] = useState([]);

  // True/False Query Active (ie set name, year, category OR intersection terms locked in)
  const [queryActive, setQueryActive] = useState(false);

  // whether to minimize Set Results list
  const [hideSetResults, setHideSetResults] = useState(false);

  // Change Handlers
  const handleInputChange = (name, value) => {
    setInputValues({
      ...inputValues,
      [name]: value,
    });
  };
  const handleTableChange = (data, changes) => {
    let tempObj = JSON.parse(JSON.stringify(tableChanges));
    changes?.forEach(([row, prop, oldValue, newValue]) => {
      if (!tempObj[row]) {
        tempObj[row] = {};
      }
      tempObj[row][prop] = newValue;
    });
    setTableChanges(tempObj);
    setTableData(data);
    console.log(data, 'data');
    // delete tempObj;
  };
  async function handleToggleIntersectionQuery(e) {
    e.preventDefault();
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      API.intersectionSearchDriver(oauthToken, intersectionTerms).then((res) => {
        setTableData(res);
      });
    } else {
      setTableData('');
    }
    setQueryActive(!queryActive);
  }
  async function handleSave(e) {
    e.preventDefault();
    alert('Save now');
  }
  return (
    <>
      {setSearch ? (
        <Col className="d-flex flex-grow-1" style={{ flexDirection: 'column' }}>
          <Row className="m-0 p-0">
            <SetSearch
              setSearch={setSearch}
              setSetSearch={setSetSearch}
              setSetResultsData={setSetResultsData}
              queryActive={queryActive}
              setQueryActive={setQueryActive}
            ></SetSearch>
          </Row>
          {queryActive ? (
            <Row className="m-0 p-0">
              <Col md={hideSetResults ? 1 : 3}>
                <SetResults
                  setTableDataRecieved={setTableDataRecieved}
                  setInputValues={setInputValues}
                  data={setResultsData}
                  setTableData={setTableData}
                  hideSetResults={hideSetResults}
                  setHideSetResults={setHideSetResults}
                  className={!tableDataRecieved ? 'w-50' : ''}
                ></SetResults>
              </Col>
              <Col md={hideSetResults ? 11 : 9}>
                <Collapse in={queryActive}>
                  <Fade in={queryActive}>
                    <SetInfo inputValues={inputValues} handleInputChange={handleInputChange}></SetInfo>
                  </Fade>
                </Collapse>
              </Col>
            </Row>
          ) : null}
          <Fade in={tableDataRecieved && queryActive}>
            <Row className="m-0 p-0 d-flex flex-grow-1">
              <QueryTable
                data={tableData}
                columnHeaders={[
                  'attributes',
                  'baseItemId',
                  'bookDescription',
                  'cardNum',
                  'cardSize',
                  'cardSort',
                  'character',
                  'currentHighPrice',
                  'currentLowPrice',
                  'defaultDescription',
                  'eBayCardDescription',
                  'factor',
                  'flags',
                  'genre',
                  'gradedCardDescription',
                  'itemId',
                  'magDescription',
                  'percentage',
                  'playerName',
                  'prop',
                  'publishedHighPrice',
                  'publishedLowPrice',
                  'runPrint',
                  'serial',
                  'setId',
                  'setYear',
                  'sports',
                  'teamName',
                  'webDescription',
                  'weight',
                ]}
                onChange={handleTableChange}
                height={'100%'}
              />
            </Row>
          </Fade>
        </Col>
      ) : (
        <Col className="d-flex flex-grow-1" style={{ flexDirection: 'column' }}>
          <Row className="m-0 p-0">
            <IntersectionSearch
              setSearch={setSearch}
              setSetSearch={setSetSearch}
              intersectionTerms={intersectionTerms}
              setIntersectionTerms={setIntersectionTerms}
              queryActive={queryActive}
              setQueryActive={setQueryActive}
              handleToggleQuery={handleToggleIntersectionQuery}
            ></IntersectionSearch>
          </Row>
          {queryActive ? (
            <Fade in={queryActive}>
              <Row className="m-0 p-0 d-flex flex-grow-1">
                <QueryTable
                  data={tableData}
                  columnHeaders={[
                    'attributes',
                    'baseItemId',
                    'bookDescription',
                    'cardNum',
                    'cardSize',
                    'cardSort',
                    'character',
                    'currentHighPrice',
                    'currentLowPrice',
                    'defaultDescription',
                    'eBayCardDescription',
                    'factor',
                    'flags',
                    'genre',
                    'gradedCardDescription',
                    'itemId',
                    'magDescription',
                    'percentage',
                    'playerName',
                    'prop',
                    'publishedHighPrice',
                    'publishedLowPrice',
                    'runPrint',
                    'serial',
                    'setId',
                    'setYear',
                    'sports',
                    'teamName',
                    'webDescription',
                    'weight',
                  ]}
                />
              </Row>
            </Fade>
          ) : null}
        </Col>
      )}
    </>
  );
};

export default SearchAndView;
