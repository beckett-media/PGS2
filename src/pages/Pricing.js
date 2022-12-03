import React, { useState } from 'react';
import { Button, ButtonGroup, Collapse, Fade } from 'react-bootstrap';
import SetSearch from '../components/SetSearch';
import IntersectionSearch from '../components/IntersectionSearch';
import PricingGrid from '../components/PricingGrid';
import SetInfo from '../components/SetInfo';
import SetResults from '../components/SetResults';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Select from 'react-select';
import * as API from '../services/API';
import { useContext } from 'react';
import { TokenContext } from '../AppRouter';
import {
  initSetInputValues,
  altColumnHeaderOrders,
  columnHeaderOrders,
  columnHeaders,
  comparators,
  columnsToFilterBy,
  hideSelectOptions,
  getSavedHideOptions,
  defaultHeadersToHide,
  saveHideOptions,
} from './Pricing.data';

const Pricing = () => {
  const oauthToken = useContext(TokenContext);

  // Set vs Intersection search
  const [searchType, setSearchType] = useState('set');

  // SetInfo values
  const [cardsetInputValues, setCardsetInputValues] = useState(initSetInputValues);
  // Determines whether to display table or set info for set
  const [setContentView, setSetContentView] = useState('set-info');
  // Boolean for whether there is a selected set
  const [setSelected, setSetSelected] = useState(false);

  // Set Results Table data
  const [setResultsData, setSetResultsData] = useState([]);

  // Intersection Query Terms
  const [intersectionTerms, setIntersectionTerms] = useState([]);

  // True/False Query Active (ie set name, year, category OR intersection terms locked in)
  const [queryActive, setQueryActive] = useState(false);

  // whether to minimize Set Results list
  const [hideSetResults, setHideSetResults] = useState(false);

  // is there an intersection API call in progress
  const [pendingIntersection, setPendingIntersection] = useState(false);
  // is there a set search API call in progress
  const [pendingSetSearch, setPendingSetSearch] = useState(false);
  // is there a set retrieval API call in progress
  const [pendingSetRetrieval, setPendingSetRetrieval] = useState(false);

  // Tables states
  // TODO: Retrieve card data in as a result of queries
  const [tableData, setTableData] = useState([]);
  const [tableDataRecieved, setTableDataRecieved] = useState(false);
  const [tableChanges, setTableChanges] = useState({});
  const [hideOptions, setHideOptions] = useState(getSavedHideOptions);

  // Table changes (structure: { [field]: { [rowIndex]: "changedValue" }})
  const [unSavedChanges, setUnsavedChanges] = useState({});

  // Change Handlers
  const handleCardsetInputChange = (name, value, add = true) => {
    if (name === 'setFlags') {
      if (add === true) {
        setCardsetInputValues((currentValues) => {
          let alreadyContainsValue = currentValues[name].split('; ').includes(value);
          return {
            ...currentValues,
            [name]: `${currentValues[name]}${currentValues[name].length && !alreadyContainsValue ? '; ' : ''}${
              alreadyContainsValue ? '' : value
            }`,
          };
        });
      } else {
        setCardsetInputValues((currentValues) => {
          return {
            ...currentValues,
            [name]: `${removeItemFromStaticGroup(currentValues[name], value)}`,
          };
        });
      }
    } else {
      setCardsetInputValues({
        ...cardsetInputValues,
        [name]: value,
      });
    }
  };
  const removeItemFromStaticGroup = (staticGroupString, valueToRemove) => {
    const toArray = staticGroupString.split('; ');
    const index = toArray.indexOf(valueToRemove);
    if (index > -1) {
      toArray.splice(index, 1);
    }
    return toArray.join('; ');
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
  };

  const handleSaveChangesClick = () => {
    console.log('table changes', unSavedChanges);
    alert('Check console log for unsaved changes. TBD: API call');
    // TODO: API call, when success do (setUnsavedChanges({}))
  };

  const handleChangeSearchType = (value) => {
    setTableData([]);
    setSetSelected(false);
    setCardsetInputValues(initSetInputValues);
    setUnsavedChanges({});
    setSearchType(value);
    setQueryActive(false);
  };

  // Submit handlers
  async function handleIntersectQuerySubmit(e) {
    e.preventDefault();
    if (!intersectionTerms.length) return;
    if (!queryActive) {
      setTableData([]);
      setPendingIntersection(true);
      API.intersectionSearchDriver(oauthToken, 0, intersectionTerms)
        .then((res) => {
          setTableData(res);
          let previousLegacyId = +res[res.length - 1][16];
          if (res.length === 5000) {
            API.intersectionPagination(oauthToken, previousLegacyId, intersectionTerms).then((res) => {
              setTableData((currentData) => [...currentData, ...res]);
              setPendingIntersection(false);
            });
          } else {
            setPendingIntersection(false);
          }
        })
        .catch((error) => {
          console.error('ERROR:', error);
          alert('Call Failed! ' + error);
          setPendingIntersection(false);
        });
    } else {
      // setTableData('');
    }
    setQueryActive(!queryActive);
  }

  async function handleSave(e) {
    e.preventDefault();
    alert('Save now');
  }

  const hiddenHeaders = React.useMemo(
    () => [...defaultHeadersToHide, ...hideOptions.map((opt) => opt.value)],
    [hideOptions]
  );

  let pricingGrid = (
    <PricingGrid
      data={tableData}
      comparators={comparators}
      columnHeaders={columnHeaders}
      columnHeaderOrders={setSelected ? columnHeaderOrders : altColumnHeaderOrders}
      hiddenHeaders={hiddenHeaders}
      columnsToFilterBy={columnsToFilterBy}
      loading={pendingIntersection}
      unSavedChanges={unSavedChanges}
      setUnsavedChanges={setUnsavedChanges}
    />
  );

  let queryInterface = null;
  let queryContent = null;
  if (searchType === 'set') {
    queryInterface = (
      <SetSearch
        searchType={searchType}
        setSearchType={handleChangeSearchType}
        setSetResultsData={setSetResultsData}
        queryActive={queryActive}
        setQueryActive={setQueryActive}
        setHideSetResults={setHideSetResults}
        setPendingSetSearch={setPendingSetSearch}
      ></SetSearch>
    );
    queryContent = queryActive ? (
      // <Row className="m-0 p-0 mb-3 h-100">
      <Row className="m-0 p-0 d-flex flex-grow-1">
        <Col md={hideSetResults ? 1 : 3}>
          <SetResults
            setSetSelected={setSetSelected}
            setPendingSetRetrieval={setPendingSetRetrieval}
            pendingSetSearch={pendingSetSearch}
            pendingSetRetrieval={pendingSetRetrieval}
            setTableDataRecieved={setTableDataRecieved}
            setInputValues={setCardsetInputValues}
            data={setResultsData}
            setTableData={setTableData}
            hideSetResults={hideSetResults}
            setHideSetResults={setHideSetResults}
            className={!tableDataRecieved ? 'w-50' : ''}
          ></SetResults>
        </Col>
        {setSelected === true ? (
          <Col md={hideSetResults ? 11 : 9}>
            <Row className="mt-2">
              <Col>
                <ButtonGroup aria-label="Basic example">
                  <Button variant="secondary" onClick={() => setSetContentView('set-info')}>
                    Set Info
                  </Button>
                  <Button variant="secondary" onClick={() => setSetContentView('pricing-grid')}>
                    Pricing Grid
                  </Button>
                </ButtonGroup>
              </Col>
              <Col>
                <h4 className="text-center">{cardsetInputValues.setName}</h4>
              </Col>
              <Col>
                {setContentView === 'pricing-grid' ? (
                  <Button variant="primary" onClick={handleSaveChangesClick} className="float-right">
                    Save changes
                  </Button>
                ) : null}
              </Col>
            </Row>
            <Row>
              {setContentView === 'pricing-grid' ? (
                <Select
                  isMulti
                  value={hideOptions}
                  onChange={setHideOptions}
                  name="hiddenHeaders"
                  options={hideSelectOptions}
                  className="basic-multi-select my-2"
                  classNamePrefix="select"
                />
              ) : null}
            </Row>
            <Collapse in={queryActive}>
              <Fade in={queryActive}>
                {
                  {
                    'set-info': (
                      <SetInfo inputValues={cardsetInputValues} handleInputChange={handleCardsetInputChange}></SetInfo>
                    ),
                    'pricing-grid': pricingGrid,
                  }[setContentView]
                }
              </Fade>
            </Collapse>
          </Col>
        ) : null}
      </Row>
    ) : null;
  } else if (searchType === 'intersection') {
    queryInterface = (
      <IntersectionSearch
        searchType={searchType}
        setSearchType={handleChangeSearchType}
        intersectionTerms={intersectionTerms}
        setIntersectionTerms={setIntersectionTerms}
        queryActive={queryActive}
        setQueryActive={setQueryActive}
        handleQuerySubmit={handleIntersectQuerySubmit}
        pendingIntersection={pendingIntersection}
        width="full"
      ></IntersectionSearch>
    );
    queryContent = (
      // <Fade /*in={tableDataRecieved && queryActive}*/>
      <Row className="m-0 p-0 d-flex flex-grow-1">{pricingGrid}</Row>
      // </Fade>
    );
  } else {
    alert('Invalid searchType');
    console.error('Invalid searchType');
  }

  React.useEffect(() => {
    return () => {
      saveHideOptions(hideOptions);
    };
  }, [hideOptions]);

  return (
    <>
      <Col className="d-flex flex-grow-1" style={{ flexDirection: 'column' }}>
        <Row className="m-0 p-0">{queryInterface}</Row>
        {queryContent}
        {/* <Fade in={tableDataRecieved && queryActive}>
            <Row className="m-0 p-0 d-flex flex-grow-1">
              {pricingGrid}
            </Row>
          </Fade> */}
      </Col>
    </>
  );
};

export default Pricing;
