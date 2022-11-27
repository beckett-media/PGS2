import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import SetSearch from '../components/SetSearch';
import IntersectionSearch from '../components/IntersectionSearch';
import QueryTable from '../components/QueryTable';
import SetInfo from '../components/SetInfo';
import SetResults from '../components/SetResults';
import Fade from 'react-bootstrap/Fade';
import Collapse from 'react-bootstrap/Collapse';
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
  const [tableData, setTableData] = useState();
  const [tableChanges, setTableChanges] = useState({});
  // Set vs Intersection search
  const [setSearch, setSetSearch] = useState(true);
  // Set Results Table
  const [setResultsData, setSetResultsData] = useState('');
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
        <div className="" style={{ flexDirection: 'column' }}>
          <Row className="w-100 m-0">
            <SetSearch
              setSearch={setSearch}
              setSetSearch={handleSetSearchType}
              setSetResultsData={setSetResultsData}
              queryActive={queryActive}
              handleToggleQuery={handleToggleSetQuery}
            ></SetSearch>
          </Row>
          <Row className="w-100 m-0">
            <div className="setInfo">
              {setResultsData ? (
                <>
                  <SetResults
                    setInputValues={setInputValues}
                    data={setResultsData}
                    setTableData={setTableData}
                  ></SetResults>
                  <SetInfo inputValues={inputValues} handleInputChange={handleInputChange}></SetInfo>
                </>
              ) : null}
            </div>
          </Row>
          <Row className="w-100 m-0">
            {tableData ? (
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
              />
            ) : null}
          </Row>
        </div>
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
