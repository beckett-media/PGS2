import { useState, useEffect } from 'react';
import { Container, Collapse, Fade } from 'react-bootstrap';
import SetSearch from '../components/SetSearch';
import IntersectionSearch from '../components/IntersectionSearch';
import QueryTable from '../components/QueryTable';
import SetInfo from '../components/SetInfo';
import SetResults from '../components/SetResults';
import * as sets from '../functions/sets.js';
import * as item from '../functions/items';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Form, Dropdown, Button, InputGroup } from 'react-bootstrap';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import Card from 'react-bootstrap/Card';
import * as items from '../functions/items';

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
  // SetInfo values
  const [inputValues, setInputValues] = useState(initialInputValues);
  // Tables states
  // TODO: Retrieve card data in as a result of queries
  const [tableData, setTableData] = useState([]);
  const [tableDataRecieved, setTableDataRecieved] = useState(false);
  const [tableChanges, setTableChanges] = useState({});
  const [setResultDataRecieved, setSetResultDataRecieved] = useState(false);
  // Set vs Intersection search
  const [setSearch, setSetSearch] = useState(true);
  // Set Results Table
  const [setResultsData, setSetResultsData] = useState([]);
  // Query Terms Variable
  const [intersectionTerms, setIntersectionTerms] = useState([]);

  // True/False Query Active
  const [queryActive, setQueryActive] = useState(false);

  // Change Handlers
  const handleInputChange = (name, value) => {
    setInputValues({
      ...inputValues,
      [name]: value,
    });
  };
  const handleSetSearchType = (val) => {
    setSetSearch(val);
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
  async function handleToggleSetQuery(e) {
    setQueryActive(!queryActive);
  }
  async function handleToggleIntersectionQuery(e) {
    e.preventDefault();
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      items.intersectionSearchDriver(intersectionTerms).then((res) => {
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
          <Row>
            <SetSearch
              setSetResultDataRecieved={setSetResultDataRecieved}
              setSearch={setSearch}
              setSetSearch={setSetSearch}
              setSetResultsData={setSetResultsData}
            ></SetSearch>
          </Row>
          <Row>
            <Col className="d-flex justify-content-center">
              <Collapse in={!setResultDataRecieved}>
                <Fade in={!setResultDataRecieved}>
                  <Row>
                    <SetResults
                      setTableDataRecieved={setTableDataRecieved}
                      setInputValues={setInputValues}
                      data={setResultsData}
                      setTableData={setTableData}
                    ></SetResults>
                  </Row>
                </Fade>
              </Collapse>
              <Collapse in={tableDataRecieved}>
                <Fade in={tableDataRecieved}>
                  <Row className={'flex-grow-1 w-100'}>
                    <SetInfo inputValues={inputValues} handleInputChange={handleInputChange}></SetInfo>
                  </Row>
                </Fade>
              </Collapse>
            </Col>
          </Row>
          <Collapse in={tableDataRecieved}>
            <Fade in={tableDataRecieved}>
              <Row>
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
                  height={'50vh'}
                />
              </Row>
            </Fade>
          </Collapse>
        </Col>
      ) : (
        <div className="SearchAndView d-flex flex-grow-1" style={{ flexDirection: 'column' }}>
          <IntersectionSearch
            setSearch={setSearch}
            setSetSearch={(args) => {
              handleSetSearchType(args);
            }}
            intersectionTerms={intersectionTerms}
            setIntersectionTerms={(args) => {
              setIntersectionTerms(args);
            }}
            queryActive={queryActive}
            handleToggleQuery={handleToggleIntersectionQuery}
          ></IntersectionSearch>
          <Row className="d-flex flex-grow-1 w-100" style={{ flexDirection: 'column' }}>
            <Collapse in={queryActive}>
              <Fade in={queryActive}>
                <Card className="h-100">
                  <Card.Body>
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
                  </Card.Body>
                </Card>
              </Fade>
            </Collapse>
          </Row>
          <Row>
            <Collapse in={queryActive}>
              <Fade in={queryActive}>
                <Button variant="success" type="submit" className="" onClick={handleSave}>
                  Save Changes
                </Button>
              </Fade>
            </Collapse>
          </Row>
        </div>
      )}
    </>
  );
};

export default SearchAndView;
